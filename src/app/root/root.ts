import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n, langNames, langs } from '../i18n/i18n';
import { Seo } from '../seo';

@Component({
  selector: 'app-root-page',
  imports: [RouterLink],
  template: `
    <section class="container root">
      <h1>Luca Del Grosso</h1>
      <p>{{ i18n.t().root.pick }}</p>
      <ul>
        @for (lang of langs; track lang) {
          <li>
            <a class="button" [routerLink]="['/', lang]" [attr.hreflang]="lang">{{
              langNames[lang]
            }}</a>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .root {
      display: grid;
      place-items: center;
      gap: 1rem;
      min-height: 70vh;
      text-align: center;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
      padding: 0;
      list-style: none;
    }
  `,
})
export class Root {
  protected readonly i18n = inject(I18n);
  protected readonly langs = langs;
  protected readonly langNames = langNames;

  constructor() {
    inject(Seo).track('home');
  }
}
