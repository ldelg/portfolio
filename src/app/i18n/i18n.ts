import { Injectable, computed, signal } from '@angular/core';
import { en } from './en';
import { es } from './es';
import { it } from './it';

export const langs = ['en', 'it', 'es'] as const;
export type Lang = (typeof langs)[number];
export const langNames: Record<Lang, string> = { en: 'English', it: 'Italiano', es: 'Español' };
export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);

const dictionaries = { en, it, es };

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>('en');
  readonly t = computed(() => dictionaries[this.lang()]);

  use(value: string | null): Lang {
    this.lang.set(isLang(value) ? value : 'en');
    return this.lang();
  }
}
