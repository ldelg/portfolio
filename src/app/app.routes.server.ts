import { RenderMode, ServerRoute } from '@angular/ssr';
import { langs } from './i18n/i18n';

const getPrerenderParams = async () => langs.map((lang) => ({ lang }));

export const serverRoutes: ServerRoute[] = [
  { path: ':lang', renderMode: RenderMode.Prerender, getPrerenderParams },
  { path: ':lang/card', renderMode: RenderMode.Prerender, getPrerenderParams },
  { path: ':lang/cv', renderMode: RenderMode.Prerender, getPrerenderParams },
  { path: '**', renderMode: RenderMode.Prerender },
];
