import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="bg-surface rounded-2xl border border-line shadow-soft overflow-hidden">
      @if (title) {
        <div class="px-6 py-5 border-b border-line flex items-start justify-between gap-4">
          <div>
            <h3 class="font-display text-lg font-semibold text-ink">{{ title }}</h3>
            @if (subtitle) {
              <p class="text-sm text-ink-muted mt-0.5">{{ subtitle }}</p>
            }
          </div>
          <ng-content select="[cardActions]" />
        </div>
      }
      <div class="p-6">
        <ng-content />
      </div>
    </div>
  `,
})
export class CardComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
