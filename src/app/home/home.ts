import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';
import { InfoTip } from '../info-tip/info-tip';
import { featured, profile, projects, skills, smallProjects, stages } from '../profile';
import { Reviews } from '../reviews/reviews';
import { Seo } from '../seo';

@Component({
  selector: 'app-home',
  imports: [RouterLink, InfoTip, Reviews],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly cardLink = computed(() => ['/', this.i18n.lang(), 'card']);
  protected readonly cvFile = computed(() => `/cv/luca-del-grosso-cv-${this.i18n.lang()}.pdf`);
  protected readonly profile = profile;
  protected readonly stages = stages;
  protected readonly featured = featured;
  protected readonly projects = projects;
  protected readonly smallProjects = smallProjects;
  protected readonly skills = skills;

  constructor() {
    inject(Seo).track('home');
  }
}
