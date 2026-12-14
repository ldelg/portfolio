import { Component, DOCUMENT, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18n, langNames, langs } from '../i18n/i18n';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly i18n = inject(I18n);
  protected readonly langs = langs;
  protected readonly langNames = langNames;
  protected readonly sections = ['journey', 'projects', 'skills', 'reviews', 'contact'] as const;
  private readonly router = inject(Router);
  private readonly root = inject(DOCUMENT).documentElement;

  protected switchLang(lang: string) {
    this.router.navigate(this.router.url.includes('/card') ? [lang, 'card'] : [lang]);
  }

  protected toggleTheme() {
    const theme = this.root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    this.root.dataset['theme'] = theme;
    localStorage.setItem('theme', theme);
  }
}
