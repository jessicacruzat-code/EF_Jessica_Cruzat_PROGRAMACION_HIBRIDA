import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'aviso-create',
    loadComponent: () => import('./paginas/aviso-create/aviso-create.page').then( m => m.AvisoCreatePage)
  },
];
