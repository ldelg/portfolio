import { Component, input, signal } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-info-tip',
  template: `
    <button
      type="button"
      [attr.aria-label]="label()"
      [attr.aria-describedby]="id"
      [attr.aria-expanded]="open()"
      (click)="open.set(!open())"
      (blur)="open.set(false)"
      (keydown.escape)="open.set(false)"
    >
      i
    </button>
    <span role="tooltip" [id]="id" [class.open]="open()">{{ text() }}</span>
  `,
  styleUrl: './info-tip.scss',
})
export class InfoTip {
  readonly text = input.required<string>();
  readonly label = input('Info');
  protected readonly open = signal(false);
  protected readonly id = `tip-${nextId++}`;
}
