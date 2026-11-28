import { RenderMode, ServerRoute } from '@angular/ssr';
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'curriculum', renderMode: RenderMode.Prerender },
  { path: 'learn/access-control', renderMode: RenderMode.Prerender },
  { path: 'playground/access-control', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
