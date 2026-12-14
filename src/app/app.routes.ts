import { inject } from '@angular/core';
import { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { Home } from './home/home';
import { I18n, Lang, isLang } from './i18n/i18n';
import { Root } from './root/root';

const useLang: ResolveFn<Lang> = (route) => inject(I18n).use(route.paramMap.get('lang'));
const validLang: CanMatchFn = (_, [segment]) => isLang(segment?.path);
const card = () => import('./card/card').then((m) => m.Card);

export const routes: Routes = [
  { path: '', component: Root, resolve: { lang: useLang } },
  { path: 'card', loadComponent: card, resolve: { lang: useLang } },
  {
    path: ':lang',
    canMatch: [validLang],
    resolve: { lang: useLang },
    children: [
      { path: '', component: Home },
      { path: 'card', loadComponent: card },
      { path: 'cv', loadComponent: () => import('./cv/cv').then((m) => m.Cv) },
    ],
  },
  { path: '**', redirectTo: '' },
];
