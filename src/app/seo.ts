import { DOCUMENT, Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../environments/environment';
import { I18n, Lang, langs } from './i18n/i18n';
import { profile } from './profile';

type Page = 'home' | 'card' | 'cv';

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly i18n = inject(I18n);

  track(page: Page) {
    effect(() => this.apply(page, this.i18n.lang()));
  }

  private apply(page: Page, lang: Lang) {
    const meta = this.i18n.t().meta;
    const url = (l: Lang) => `${environment.siteUrl}/${l}/${page === 'home' ? '' : `${page}/`}`;
    const title = { home: meta.title, card: meta.cardTitle, cv: meta.cvTitle }[page];
    const description = page === 'card' ? meta.cardDescription : meta.description;

    this.doc.documentElement.lang = lang;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: page === 'cv' ? 'noindex' : 'index, follow' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    for (const [property, content] of [
      ['og:type', 'profile'],
      ['og:title', title],
      ['og:description', description],
      ['og:url', url(lang)],
      ['og:locale', meta.locale],
      ['og:image', `${environment.siteUrl}/og.png`],
    ]) {
      this.meta.updateTag({ property, content });
    }

    this.doc.head.querySelectorAll('link[data-seo]').forEach((link) => link.remove());
    this.link('canonical', url(lang));
    for (const l of langs) this.link('alternate', url(l), l);
    this.link('alternate', url('en'), 'x-default');

    const script =
      this.doc.getElementById('person') ??
      this.doc.head.appendChild(this.doc.createElement('script'));
    script.id = 'person';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: meta.description,
      url: url(lang),
      email: `mailto:${profile.email}`,
      image: `${environment.siteUrl}/og.png`,
      address: { '@type': 'PostalAddress', addressCountry: 'ES' },
      worksFor: { '@type': 'Organization', name: 'NTT DATA' },
      alumniOf: { '@type': 'EducationalOrganization', name: 'I.T.I.S. Luigi Di Savoia' },
      knowsLanguage: ['en', 'it', 'es'],
      knowsAbout: [
        'Angular',
        'TypeScript',
        'RxJS',
        'NgRx',
        'React',
        'Java Spring',
        'Micro-frontends',
      ],
      sameAs: [profile.linkedin, profile.github],
    });
  }

  private link(rel: string, href: string, hreflang?: string) {
    const link = this.doc.createElement('link');
    link.rel = rel;
    link.href = href;
    if (hreflang) link.hreflang = hreflang;
    link.setAttribute('data-seo', '');
    this.doc.head.appendChild(link);
  }
}
