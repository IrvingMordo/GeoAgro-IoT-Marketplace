import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';

export interface TelemetryRequest {
  deviceId: string;
  farmId: string;
  timestamp: string;
  metrics: Record<string, number>;
}

export interface TelemetryResponse {
  id: string;
  deviceId: string;
  farmId: string;
  timestamp: string;
  metrics: Record<string, number>;
}

@Injectable({ providedIn: 'root' })
export class TelemetryService {
  constructor(private http: HttpClient) {}

  ingest(payload: TelemetryRequest): Observable<TelemetryResponse> {
    return this.http.post<TelemetryResponse>(`${API_BASE_URL}/telemetry`, payload);
  }
}
