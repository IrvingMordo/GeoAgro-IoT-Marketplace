import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Alert, AlertService } from '../../../../core/services/alert.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notification-feed',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="space-y-3 max-h-[22rem] overflow-y-auto pr-1">
      @if (alerts().length === 0) {
        <div class="text-center py-12">
          <div class="w-12 h-12 rounded-2xl bg-brand-mist mx-auto flex items-center justify-center text-brand text-xl mb-3">
            ◎
          </div>
          <p class="text-sm text-ink-muted">Escuchando el campo...</p>
          <p class="text-xs text-ink-faint mt-1">Las alertas aparecerán aquí en tiempo real</p>
        </div>
      }
      @for (alert of alerts(); track alert.id) {
        <div class="flex gap-3 p-4 rounded-xl bg-danger-wash border border-danger/10 animate-slide-in">
          <div class="flex-shrink-0 w-9 h-9 rounded-xl bg-danger/10 flex items-center justify-center text-danger text-sm font-bold">
            !
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-ink leading-snug">{{ alert.message }}</p>
            <p class="text-xs text-ink-faint mt-1.5">
              {{ alert.createdAt | date:'short' }} · {{ alert.alertType }}
            </p>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes slide-in {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-slide-in { animation: slide-in 0.35s ease-out; }
  `],
})
export class NotificationFeedComponent implements OnInit, OnDestroy {
  readonly alerts = signal<Alert[]>([]);
  private subscription: Subscription | null = null;

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.alertService.connectStream();
    this.subscription = this.alertService.alerts$.subscribe((alert) => {
      this.alerts.update((current) => [alert, ...current].slice(0, 50));
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.alertService.disconnectStream();
  }
}
