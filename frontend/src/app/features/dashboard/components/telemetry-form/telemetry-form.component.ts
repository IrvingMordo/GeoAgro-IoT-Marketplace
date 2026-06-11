import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { TelemetryService } from '../../../../core/services/telemetry.service';

@Component({
  selector: 'app-telemetry-form',
  standalone: true,
  imports: [FormsModule, ButtonComponent],
  template: `
    <form class="space-y-4" (ngSubmit)="submit()">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Dispositivo</label>
          <input type="text" [(ngModel)]="deviceId" name="deviceId" class="input-field" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Finca</label>
          <input type="text" [(ngModel)]="farmId" name="farmId" class="input-field" />
        </div>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Humedad %</label>
          <input type="number" [(ngModel)]="humidity" name="humidity" min="0" max="100" step="0.1" class="input-field" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Temp °C</label>
          <input type="number" [(ngModel)]="temperature" name="temperature" step="0.1" class="input-field" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">pH</label>
          <input type="number" [(ngModel)]="ph" name="ph" step="0.1" class="input-field" />
        </div>
      </div>

      @if (message()) {
        <p class="text-xs px-4 py-3 rounded-xl"
           [class]="success() ? 'bg-brand-mist text-brand border border-brand-soft/20' : 'bg-danger-wash text-danger border border-danger/10'">
          {{ message() }}
        </p>
      }

      <app-button type="submit" [disabled]="loading()" variant="secondary">
        {{ loading() ? 'Enviando...' : 'Enviar lectura al campo' }}
      </app-button>
    </form>
  `,
})
export class TelemetryFormComponent {
  readonly submitted = output<void>();

  deviceId = 'sensor-001';
  farmId = 'farm-central';
  humidity = 15.5;
  temperature = 28.3;
  ph = 6.8;

  readonly loading = signal(false);
  readonly message = signal('');
  readonly success = signal(false);

  constructor(private telemetryService: TelemetryService) {}

  submit(): void {
    this.loading.set(true);
    this.message.set('');

    this.telemetryService.ingest({
      deviceId: this.deviceId,
      farmId: this.farmId,
      timestamp: new Date().toISOString(),
      metrics: { humidity: this.humidity, temperature: this.temperature, ph: this.ph },
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        this.message.set('Lectura registrada. Si la humedad es < 20%, se generará una alerta en ~30 s.');
        this.submitted.emit();
      },
      error: (err) => {
        this.loading.set(false);
        this.success.set(false);
        this.message.set(err.error?.message ?? 'No se pudo enviar la telemetría');
      },
    });
  }
}
