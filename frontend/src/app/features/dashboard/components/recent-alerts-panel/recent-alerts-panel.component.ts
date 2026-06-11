import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Alert } from '../../../../core/services/alert.service';

@Component({
  selector: 'app-recent-alerts-panel',
  standalone: true,
  imports: [DatePipe, RouterLink],
  template: `
    <div class="space-y-2">
      @if (alerts.length === 0) {
        <p class="text-sm text-ink-muted text-center py-6">No hay alertas recientes</p>
      }
      @for (alert of alerts; track alert.id) {
        <div class="flex gap-3 p-3 rounded-xl bg-danger-wash/60 border border-danger/10">
          <div class="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center text-danger text-xs font-bold shrink-0">
            !
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-ink leading-snug line-clamp-2">{{ alert.message }}</p>
            <p class="text-xs text-ink-faint mt-1">{{ alert.farmId }} · {{ alert.createdAt | date:'short' }}</p>
          </div>
        </div>
      }
      @if (alerts.length > 0) {
        <a routerLink="/alerts" class="block text-center text-xs font-semibold text-brand hover:underline pt-2">
          Ver historial completo →
        </a>
      }
    </div>
  `,
})
export class RecentAlertsPanelComponent {
  @Input({ required: true }) alerts: Alert[] = [];
}
