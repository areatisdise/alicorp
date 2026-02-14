import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

export interface Area {
  id: number;
  codigo: string;
  nombre: string;
  estado: boolean;
  createdAt: Date;
  updatedAt: Date;
  SubArea?: any[];
}

@Component({
  selector: 'app-area',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './area.html',
  styleUrls: ['./area.css']
})
export class AreaComponent implements OnInit {
  @ViewChild('areaForm') areaForm!: NgForm; // Referencia al formulario
  
  areas: Area[] = [];
  newArea: Partial<Area> = {
    codigo: '',
    nombre: '',
    estado: true
  };
  loading = false;
  error = '';
  successMessage = '';
  private apiUrl = 'http://localhost:3000/api/areas';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAreas();
  }

  loadAreas(): void {
    this.loading = true;
    this.error = '';
    
    this.http.get<Area[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.areas = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las áreas: ' + err.message;
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  onSubmit(): void {
    // Validar campos ANTES de hacer cualquier cosa
    if (!this.newArea.codigo?.trim()) {
      this.error = 'El código es requerido';
      return;
    }
    
    if (!this.newArea.nombre?.trim()) {
      this.error = 'El nombre es requerido';
      return;
    }
    
    // Limpiar espacios
    const areaData = {
      codigo: this.newArea.codigo.trim(),
      nombre: this.newArea.nombre.trim(),
      estado: this.newArea.estado ?? true
    };
    
    this.loading = true;
    this.error = '';
    this.successMessage = '';
    
    this.http.post<Area>(this.apiUrl, areaData).subscribe({
      next: (response) => {
        this.successMessage = 'Área creada exitosamente';
        
        // 1. PRIMERO: Agregar el área a la lista manualmente (más rápido)
        this.areas = [response, ...this.areas];
        
        // 2. SEGUNDO: Resetear el formulario COMPLETAMENTE
        this.newArea = { codigo: '', nombre: '', estado: true };
        
        // 3. TERCERO: Resetear el estado del formulario
        if (this.areaForm) {
          this.areaForm.resetForm();
          this.areaForm.form.markAsPristine();
          this.areaForm.form.markAsUntouched();
        }
        
        // 4. CUARTO: Quitar el loading
        this.loading = false;
        
        // 5. OPCIONAL: Recargar para asegurar consistencia (pero después de todo)
        setTimeout(() => {
          this.loadAreas();
        }, 100);
        
        // Limpiar mensaje de éxito
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        // Manejar error específico
        if (err.status === 409 || err.error?.message?.includes('código ya existe')) {
          this.error = 'Ya existe un área con ese código';
        } else {
          this.error = 'Error al crear el área: ' + (err.error?.message || err.message);
        }
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  toggleEstado(area: Area): void {
    const nuevoEstado = !area.estado;
    
    this.http.patch<Area>(`${this.apiUrl}/${area.id}`, { 
      estado: nuevoEstado 
    }).subscribe({
      next: () => {
        // Actualizar localmente
        area.estado = nuevoEstado;
        this.successMessage = `Área ${nuevoEstado ? 'activada' : 'desactivada'} exitosamente`;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        this.error = 'Error al actualizar el área: ' + err.message;
        console.error('Error:', err);
      }
    });
  }

  deleteArea(area: Area): void {
    if (confirm(`¿Estás seguro de eliminar el área "${area.nombre}"?`)) {
      this.http.delete<Area>(`${this.apiUrl}/${area.id}`).subscribe({
        next: () => {
          // Eliminar localmente
          this.areas = this.areas.filter(a => a.id !== area.id);
          this.successMessage = 'Área eliminada exitosamente';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (err) => {
          this.error = 'Error al eliminar el área: ' + err.message;
          console.error('Error:', err);
        }
      });
    }
  }
}