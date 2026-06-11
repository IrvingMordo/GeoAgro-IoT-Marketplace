import { Component, Input } from '@angular/core';
import { FarmSummary } from '../../../../core/services/dashboard.service';

@Component({
  selector: 'app-farms-grid',
  standalone: true,
  template: `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      @for (farm of farms; track farm.farmId) {
        <article class="p-4 rounded-xl border border-line bg-canvas/50 hover:bg-brand-mist/30 transition-colors">
          <div class="flex items-start justify-between gap-3 mb-3">
            <div>
              <h4 class="font-display font-semibold text-ink">{{ farm.name }}</h4>
              <p class="text-xs text-ink-muted mt-0.5">{{ farm.region }} · {{ farm.cropType }}</p>
            </div>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-lg shrink-0" [class]="statusClass(farm.status)">
              {{ statusLabel(farm.status) }}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-3 text-center">
            <div class="py-2 rounded-lg bg-surface border border-line">
              <p class="text-lg font-display font-semibold text-brand">{{ farm.sensorCount }}</p>
              <p class="text-[10px] text-ink-faint uppercase tracking-wide">Sensores</p>
            </div>
            <div class="py-2 rounded-lg bg-surface border border-line">
              <p class="text-lg font-display font-semibold" [class]="humidityClass(farm.latestHumidity)">
                {{ farm.latestHumidity != null ? farm.latestHumidity + '%' : '—' }}
              </p>
              <p class="text-[10px] text-ink-faint uppercase tracking-wide">Humedad</p>
            </div>
            <div class="py-2 rounded-lg bg-surface border border-line">
              <p class="text-lg font-display font-semibold text-ink">
                {{ farm.latestTemperature != null ? farm.latestTemperature + '°' : '—' }}
              </p>
              <p class="text-[10px] text-ink-faint uppercase tracking-wide">Temp</p>
            </div>
          </div>

          <div class="flex items-center justify-between mt-3 pt-3 border-t border-line text-xs text-ink-muted">
            <span>{{ farm.areaHa }} ha</span>
            @if (farm.alertCount > 0) {
              <span class="text-danger font-medium">{{ farm.alertCount }} alerta(s)</span>
            } @else {
              <span class="text-brand-soft">Sin alertas</span>
            }
          </div>
        </article>
      }
    </div>
  `,
})
export class FarmsGridComponent {
  @Input({ required: true }) farms: FarmSummary[] = [];

  statusClass(status: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'bg-brand-mist text-brand',
      WARNING: 'bg-accent-wash text-accent',
      CRITICAL: 'bg-danger-wash text-danger',
    };
    return map[status] ?? 'bg-canvas text-ink-muted';
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'Activa',
      WARNING: 'Atención',
      CRITICAL: 'Crítica',
    };
    return map[status] ?? status;
  }

  humidityClass(humidity: number | null): string {
    if (humidity == null) return 'text-ink-faint';
    if (humidity < 20) return 'text-danger';
    if (humidity < 35) return 'text-accent';
    return 'text-brand';
  }
}
