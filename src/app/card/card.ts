import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import qrcode from 'qrcode-generator';
import { environment } from '../../environments/environment';
import { I18n } from '../i18n/i18n';
import { InfoTip } from '../info-tip/info-tip';
import { profile } from '../profile';
import { Seo } from '../seo';

@Component({
  selector: 'app-card',
  imports: [RouterLink, InfoTip],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  protected readonly i18n = inject(I18n);
  protected readonly t = computed(() => this.i18n.t().card);
  protected readonly profile = profile;
  protected readonly url = computed(() => `${environment.siteUrl}/${this.i18n.lang()}/`);
  protected readonly displayUrl = environment.siteUrl.replace(/^https:\/\//, '');

  protected readonly qr = computed(() => {
    const code = qrcode(0, 'M');
    code.addData(this.url());
    code.make();
    const size = code.getModuleCount();
    let path = '';
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (code.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`;
      }
    }
    return { size, path };
  });

  protected readonly vcard = computed(
    () =>
      'data:text/vcard;charset=utf-8,' +
      encodeURIComponent(
        [
          'BEGIN:VCARD',
          'VERSION:3.0',
          'N:Del Grosso;Luca;;;',
          `FN:${profile.name}`,
          `TITLE:${profile.title}`,
          `EMAIL;TYPE=INTERNET:${profile.email}`,
          `URL:${this.url()}`,
          `X-SOCIALPROFILE;TYPE=linkedin:${profile.linkedin}`,
          `X-SOCIALPROFILE;TYPE=github:${profile.github}`,
          'ADR;TYPE=WORK:;;;;;;Spain',
          'END:VCARD',
        ].join('\r\n'),
      ),
  );

  constructor() {
    inject(Seo).track('card');
  }

  protected print() {
    window.print();
  }
}
