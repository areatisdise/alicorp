import { Routes } from '@angular/router';
import { AreaComponent } from './componentes/area/area';

export const routes: Routes = [
    { path: '', redirectTo: '/areas', pathMatch: 'full' },
    { path: 'areas', component: AreaComponent },
    { path: '**', redirectTo: '/areas' }
];
