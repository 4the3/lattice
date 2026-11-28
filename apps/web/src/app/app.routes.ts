import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'curriculum' },
  {
    path: 'curriculum',
    title: 'Curriculum · Lattice',
    loadComponent: () => import('./curriculum/curriculum').then((m) => m.Curriculum),
  },
  {
    path: 'learn/access-control',
    title: 'Checking document access · Lattice',
    loadComponent: () => import('./lesson/lesson').then((m) => m.Lesson),
  },
  {
    path: 'playground/access-control',
    title: 'Access control playground · Lattice',
    loadComponent: () => import('./playground/playground').then((m) => m.Playground),
  },
  {
    path: '**',
    loadComponent: () => import('./core/not-found').then((m) => m.NotFound),
    title: 'Page not found · Lattice',
  },
];
