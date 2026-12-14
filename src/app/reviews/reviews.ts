import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import {
  FieldState,
  FormField,
  form,
  maxLength,
  minLength,
  pattern,
  required,
  submit,
} from '@angular/forms/signals';
import { environment } from '../../environments/environment';
import { I18n } from '../i18n/i18n';
import { InfoTip } from '../info-tip/info-tip';

interface Review {
  id: string;
  name: string;
  role: string | null;
  body: string;
  linkedin_url: string | null;
}

const { supabaseUrl, supabaseKey } = environment;
const endpoint = supabaseUrl && supabaseKey ? `${supabaseUrl}/rest/v1/reviews` : '';
const headers: Record<string, string> = {
  apikey: supabaseKey,
  ...(supabaseKey.startsWith('eyJ') && { Authorization: `Bearer ${supabaseKey}` }),
};

@Component({
  selector: 'app-reviews',
  imports: [FormField, InfoTip],
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss',
})
export class Reviews {
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => this.i18n.t().reviews);
  protected readonly reviews = signal<Review[]>([]);
  protected readonly loading = signal(!!endpoint);
  protected readonly status = signal<'idle' | 'sent' | 'failed' | 'closed'>('idle');
  private openedAt = 0;

  protected readonly model = signal({ name: '', role: '', body: '', linkedin: '', website: '' });
  protected readonly form = form(this.model, (review) => {
    required(review.name);
    maxLength(review.name, 80);
    maxLength(review.role, 100);
    required(review.body);
    minLength(review.body, 30);
    maxLength(review.body, 1000);
    pattern(review.linkedin, /^(https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[\w%-]+\/?)?$/);
  });

  constructor() {
    afterNextRender(async () => {
      this.openedAt = Date.now();
      if (!endpoint) return;
      const query = 'select=id,name,role,body,linkedin_url&approved=eq.true&order=created_at.desc';
      const res = await fetch(`${endpoint}?${query}`, { headers }).catch(() => null);
      if (res?.ok) this.reviews.set(await res.json());
      this.loading.set(false);
    });
  }

  protected error(field: FieldState<string>) {
    const [first] = field.touched() ? field.errors() : [];
    return first ? this.t().errors[first.kind] : '';
  }

  protected send(event: Event) {
    event.preventDefault();
    submit(this.form, async () => {
      const { name, role, body, linkedin, website } = this.model();
      if (website || Date.now() - this.openedAt < 3000) return this.status.set('sent');
      if (!endpoint) return this.status.set('closed');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          name: name.trim(),
          role: role.trim() || null,
          body: body.trim(),
          linkedin_url: linkedin || null,
          lang: this.i18n.lang(),
        }),
      }).catch(() => null);
      this.status.set(res?.ok ? 'sent' : 'failed');
    });
  }
}
