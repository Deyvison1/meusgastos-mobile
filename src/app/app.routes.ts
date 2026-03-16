import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/folder/debt',
    pathMatch: 'full',
  },
  {
    path: 'folder',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
    children: [
      {
        path: 'debt',
        loadComponent: () =>
          import('./pages/debt/debt.component').then((m) => m.DebtComponent),
        canActivate: [AuthGuard],
      },
      {
        path: 'credit',
        loadComponent: () =>
          import('./pages/credit/credit.component').then(
            (m) => m.CreditComponent,
          ),
        canActivate: [AuthGuard],
      }
    ],
  },
  {
    path: '**',
    redirectTo: '/folder/debt',
  },
];
