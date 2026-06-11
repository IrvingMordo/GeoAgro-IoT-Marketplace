import { Component, OnInit, signal } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { FarmMapComponent } from './components/farm-map/farm-map.component';
import { NotificationFeedComponent } from './components/notification-feed/notification-feed.component';
import { TelemetryFormComponent } from './components/telemetry-form/telemetry-form.component';
import { FarmsGridComponent } from './components/farms-grid/farms-grid.component';
import { RecentAlertsPanelComponent } from './components/recent-alerts-panel/recent-alerts-panel.component';
import { SensorActivityComponent } from './components/sensor-activity/sensor-activity.component';
import {
  DashboardOverview,
  DashboardService,
  DashboardStats,
  FarmSummary,
  TelemetryReading,
} from '../../core/services/dashboard.service';
import { Alert } from '../../core/services/alert.service';
import { AuthService } from '../../core/services/auth.service';

interface StatCard {
  label: string;
  value: string;
  icon: string;
  accent: string;
  trend?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CardComponent,
    FarmMapComponent,
    NotificationFeedComponent,
    TelemetryFormComponent,
    FarmsGridComponent,
    RecentAlertsPanelComponent,
    SensorActivityComponent,
  ],
  template: `
    <div class="px-6 py-8 lg:px-10 lg:py-10 max-w-[90rem] mx-auto">
      <header class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-brand-soft uppercase tracking-widest mb-2">Panel de control</p>
          <h1 class="font-display text-3xl lg:text-4xl font-semibold text-ink">
            Hola, {{ firstName() }}
          </h1>
          <p class="text-ink-muted mt-2 max-w-xl">
            {{ summaryLine() }}
          </p>
        </div>
        <div class="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-mist border border-brand-soft/20">
          <span class="w-2 h-2 rounded-full bg-brand-soft animate-pulse"></span>
          <span class="text-sm font-medium text-brand">Sistema operativo</span>
        </div>
      </header>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        @for (stat of statCards(); track stat.label) {
          <div class="stat-card">
            <div class="flex items-center justify-between mb-3">
              <span class="text-2xl">{{ stat.icon }}</span>
              <span class="w-2 h-2 rounded-full" [class]="stat.accent"></span>
            </div>
            <p class="text-xs font-medium text-ink-muted uppercase tracking-wide">{{ stat.label }}</p>
            <p class="font-display text-3xl font-semibold text-ink mt-1">{{ stat.value }}</p>
            @if (stat.trend) {
              <p class="text-xs text-ink-faint mt-1">{{ stat.trend }}</p>
            }
          </div>
        }
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div class="xl:col-span-2">
          <app-card title="Mapa nacional de fincas" subtitle="Vista geográfica de todas las parcelas monitoreadas">
            <app-farm-map [farms]="farms()" />
          </app-card>
        </div>
        <div class="space-y-6">
          <app-card title="Alertas recientes" subtitle="Últimas anomalías detectadas">
            <app-recent-alerts-panel [alerts]="recentAlerts()" />
          </app-card>
          <app-card title="Alertas en vivo" subtitle="Stream SSE conectado">
            <span cardActions class="badge-live">En vivo</span>
            <app-notification-feed />
          </app-card>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <app-card title="Mis fincas" [subtitle]="farms().length + ' parcelas activas en el sistema'">
          <app-farms-grid [farms]="farms()" />
        </app-card>

        <app-card title="Actividad de sensores" subtitle="Últimas lecturas de telemetría">
          <app-sensor-activity [readings]="recentReadings()" />
        </app-card>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card title="Simulador IoT" subtitle="Envía lecturas de campo al backend">
          <app-telemetry-form (submitted)="refresh()" />
        </app-card>

        <app-card title="Resumen del día" subtitle="Indicadores clave de operación">
          <div class="space-y-4">
            @for (item of healthItems(); track item.label) {
              <div class="flex items-center justify-between p-3 rounded-xl bg-canvas border border-line">
                <div class="flex items-center gap-3">
                  <span class="text-lg">{{ item.icon }}</span>
                  <span class="text-sm text-ink-muted">{{ item.label }}</span>
                </div>
                <span class="text-sm font-semibold text-ink">{{ item.value }}</span>
              </div>
            }
          </div>
        </app-card>
      </div>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  readonly statCards = signal<StatCard[]>(this.emptyStats());
  readonly farms = signal<FarmSummary[]>([]);
  readonly recentAlerts = signal<Alert[]>([]);
  readonly recentReadings = signal<TelemetryReading[]>([]);
  readonly stats = signal<DashboardStats | null>(null);

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  firstName(): string {
    const name = this.authService.currentUser()?.fullName ?? 'Usuario';
    return name.split(' ')[0];
  }

  summaryLine(): string {
    const s = this.stats();
    if (!s) return 'Cargando datos del campo...';
    return `Monitoreando ${s.farmsMonitored} fincas con ${s.activeSensors} sensores activos y ${s.readingsToday} lecturas hoy.`;
  }

  healthItems(): { icon: string; label: string; value: string }[] {
    const s = this.stats();
    const criticalFarms = this.farms().filter((f) => f.status === 'CRITICAL').length;
    const warningFarms = this.farms().filter((f) => f.status === 'WARNING').length;

    return [
      { icon: '◎', label: 'Sensores en línea', value: s ? String(s.activeSensors) : '—' },
      { icon: '◉', label: 'Fincas con alertas', value: String(this.farms().filter((f) => f.alertCount > 0).length) },
      { icon: '△', label: 'Estado crítico', value: String(criticalFarms) },
      { icon: '◇', label: 'Requieren atención', value: String(warningFarms) },
      { icon: '◈', label: 'Lecturas registradas hoy', value: s ? String(s.readingsToday) : '—' },
    ];
  }

  refresh(): void {
    this.dashboardService.getOverview().subscribe({
      next: (overview) => this.applyOverview(overview),
      error: () => {},
    });
  }

  private applyOverview(overview: DashboardOverview): void {
    this.stats.set(overview.stats);
    this.farms.set(overview.farms);
    this.recentAlerts.set(overview.recentAlerts);
    this.recentReadings.set(overview.recentReadings);
    this.statCards.set(this.mapStats(overview.stats));
  }

  private mapStats(stats: DashboardStats): StatCard[] {
    return [
      { label: 'Sensores', value: String(stats.activeSensors), icon: '◎', accent: 'bg-brand-soft', trend: 'En línea' },
      { label: 'Fincas', value: String(stats.farmsMonitored), icon: '◉', accent: 'bg-accent', trend: 'Monitoreadas' },
      { label: 'Lecturas hoy', value: String(stats.readingsToday), icon: '◈', accent: 'bg-brand-light', trend: 'Telemetría' },
      { label: 'Alertas', value: String(stats.totalAlerts), icon: '△', accent: 'bg-danger', trend: 'Totales' },
    ];
  }

  private emptyStats(): StatCard[] {
    return [
      { label: 'Sensores', value: '—', icon: '◎', accent: 'bg-brand-soft' },
      { label: 'Fincas', value: '—', icon: '◉', accent: 'bg-accent' },
      { label: 'Lecturas hoy', value: '—', icon: '◈', accent: 'bg-brand-light' },
      { label: 'Alertas', value: '—', icon: '△', accent: 'bg-danger' },
    ];
  }
}
