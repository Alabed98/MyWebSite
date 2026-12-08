import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Abdulrahman Alabed — Software Implementation Specialist'
  },
  {
    path: 'impressum',
    loadComponent: () =>
      import('./legal/impressum.component').then((m) => m.ImpressumComponent),
    title: 'Impressum — Abdulrahman Alabed'
  },
  {
    path: 'datenschutz',
    loadComponent: () =>
      import('./legal/datenschutz.component').then((m) => m.DatenschutzComponent),
    title: 'Datenschutzerklärung — Abdulrahman Alabed'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
