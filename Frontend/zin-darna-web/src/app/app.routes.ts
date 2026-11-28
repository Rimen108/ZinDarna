
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-detail/product-detail').then(m => m.ProductDetail)
  },
  {
    path: 'choose-role',
    loadComponent: () =>
      import('./pages/auth/choose-role/choose-role').then(m => m.ChooseRole)
  },
  {
    path: 'complete-profile',
    loadComponent: () =>
      import('./pages/auth/complete-profile/complete-profile')
        .then(m => m.CompleteProfile)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
