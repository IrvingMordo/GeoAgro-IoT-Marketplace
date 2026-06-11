import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TelemetryReading } from '../../../../core/services/dashboard.service';

@Component({
  selector: 'app-sensor-activity',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="overflow-x-auto -mx-2">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-xs text-ink-faint uppercase tracking-wide border-b border-line">
            <th class="px-3 py-2 font-semibold">Sensor</th>
            <th class="px-3 py-2 font-semibold">Finca</th>
            <th class="px-3 py-2 font-semibold">Humedad</th>
            <th class="px-3 py-2 font-semibold">Temp</th>
            <th class="px-3 py-2 font-semibold">pH</th>
            <th class="px-3 py-2 font-semibold">Hora</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line">
          @for (reading of readings; track reading.id) {
            <tr class="hover:bg-canvas/80 transition-colors">
              <td class="px-3 py-2.5 font-medium text-ink">{{ reading.deviceId }}</td>
              <td class="px-3 py-2.5 text-ink-muted">{{ reading.farmId }}</td>
              <td class="px-3 py-2.5">
                <span class="font-medium" [class]="humidityClass(reading.metrics['humidity'])">
                  {{ reading.metrics['humidity'] }}%
                </span>
              </td>
              <td class="px-3 py-2.5 text-ink-muted">{{ reading.metrics['temperature'] }}°C</td>
              <td class="px-3 py-2.5 text-ink-muted">{{ reading.metrics['ph'] }}</td>
              <td class="px-3 py-2.5 text-xs text-ink-faint whitespace-nowrap">
                {{ reading.timestamp | date:'HH:mm' }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class SensorActivityComponent {
  @Input({ required: true }) readings: TelemetryReading[] = [];

  humidityClass(value: number | undefined): string {
    if (value == null) return 'text-ink-faint';
    if (value < 20) return 'text-danger';
    if (value < 35) return 'text-accent';
    return 'text-brand';
  }
}
