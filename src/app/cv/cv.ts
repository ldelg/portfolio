import { Component, computed, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { I18n } from '../i18n/i18n';
import { featured, profile, projects, skills, stages } from '../profile';
import { Seo } from '../seo';

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

@Component({
  selector: 'app-cv',
  templateUrl: './cv.html',
  styleUrl: './cv.scss',
})
export class Cv {
  protected readonly t = inject(I18n).t;
  protected readonly profile = profile;
  protected readonly stages = stages;
  protected readonly skills = skills;
  protected readonly projects = [...featured, ...projects].map((p) => ({
    id: p.id,
    href: p.links.at(-1)!.href,
  }));
  protected readonly bare = bare;
  protected readonly site = computed(() => bare(environment.siteUrl));

  constructor() {
    inject(Seo).track('cv');
  }
}
