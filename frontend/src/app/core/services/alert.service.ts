import { Injectable, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { API_BASE_URL } from './api.config';

export interface Alert {
  id: string;
  sensorReadingId: string;
  deviceId: string;
  farmId: string;
  alertType: string;
  message: string;
  humidityValue: number;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class AlertService {
  private readonly alertSubject = new Subject<Alert>();
  readonly alerts$ = this.alertSubject.asObservable();
  private eventSource: EventSource | null = null;

  constructor(
    private http: HttpClient,
    private ngZone: NgZone
  ) {}

  getAll(): Observable<Alert[]> {
    return this.http.get<Alert[]>(`${API_BASE_URL}/alerts`);
  }

  connectStream(): void {
    if (this.eventSource) {
      return;
    }

    this.eventSource = new EventSource(`${API_BASE_URL}/alerts/stream`);

    this.eventSource.addEventListener('alert', (event: MessageEvent) => {
      const alert: Alert = JSON.parse(event.data);
      this.ngZone.run(() => this.alertSubject.next(alert));
    });

    this.eventSource.onerror = () => {
      this.disconnectStream();
      setTimeout(() => this.connectStream(), 5000);
    };
  }

  disconnectStream(): void {
    this.eventSource?.close();
    this.eventSource = null;
  }
}
