import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../shared/components/card/card.component';
import { Alert, AlertService } from '../../core/services/alert.service';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CardComponent, DatePipe],
  template: `
    <div class="px-6 py-8 lg:px-10 lg:py-10 max-w-7xl mx-auto">
      <header class="mb-10">
        <p class="text-sm font-medium text-danger uppercase tracking-widest mb-2">Centro de monitoreo</p>
        <h1 class="font-display text-3xl lg:text-4xl font-semibold text-ink">Historial de alertas</h1>
        <p class="text-ink-muted mt-2">Registro completo de anomalías detectadas en el campo</p>
      </header>

      <app-card title="Alertas registradas" [subtitle]="alerts().length + ' eventos en el sistema'">
        @if (loading()) {
          <div class="space-y-4">
            @for (i of [1,2,3]; track i) {
              <div class="flex gap-4 animate-pulse">
                <div class="w-10 h-10 rounded-xl bg-line"></div>
                <div class="flex-1 space-y-2">
                  <div class="h-4 bg-line rounded w-3/4"></div>
                  <div class="h-3 bg-line rounded w-1/2"></div>
                </div>
              </div>
            }
          </div>
        } @else if (alerts().length === 0) {
          <div class="text-center py-16">
            <div class="w-14 h-14 rounded-2xl bg-brand-mist mx-auto flex items-center justify-center text-brand text-2xl mb-4">
              ✓
            </div>
            <p class="font-medium text-ink">Sin alertas registradas</p>
            <p class="text-sm text-ink-muted mt-1">El sistema está monitoreando. Todo en orden.</p>
          </div>
        } @else {
          <div class="space-y-3">
            @for (alert of alerts(); track alert.id) {
              <div class="flex gap-4 p-4 rounded-xl border border-line hover:border-accent/30 hover:bg-accent-wash/30 transition-colors">
                <div class="w-10 h-10 rounded-xl bg-accent-wash flex items-center justify-center text-accent font-bold text-sm shrink-0">
                  !
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-ink leading-snug">{{ alert.message }}</p>
                  <div class="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-ink-faint">
                    <span>◎ {{ alert.deviceId }}</span>
                    <span>◉ {{ alert.farmId }}</span>
                    <span>{{ alert.createdAt | date:'medium' }}</span>
                  </div>
                </div>
                <span class="hidden sm:inline text-xs font-medium px-2.5 py-1 rounded-lg bg-danger-wash text-danger h-fit">
                  {{ alert.alertType }}
                </span>
              </div>
            }
          </div>
        }
      </app-card>
    </div>
  `,
})
export class AlertsComponent implements OnInit {
  readonly alerts = signal<Alert[]>([]);
  readonly loading = signal(true);

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.alertService.getAll().subscribe({
      next: (alerts) => {
        this.alerts.set(alerts);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
