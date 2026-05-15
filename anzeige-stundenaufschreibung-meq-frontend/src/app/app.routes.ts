import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'einstellungen',
    loadComponent: () =>
      import('./einstellungen/einstellungen').then((m) => m.EinstellungenComponent),
  },
];
