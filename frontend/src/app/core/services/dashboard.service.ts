import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { Alert } from './alert.service';

export interface DashboardStats {
  activeSensors: number;
  farmsMonitored: number;
  readingsToday: number;
  totalAlerts: number;
}

export interface FarmSummary {
  farmId: string;
  name: string;
  region: string;
  cropType: string;
  areaHa: number;
  latitude: number;
  longitude: number;
  status: string;
  sensorCount: number;
  latestHumidity: number | null;
  latestTemperature: number | null;
  alertCount: number;
}

export interface TelemetryReading {
  id: string;
  deviceId: string;
  farmId: string;
  timestamp: string;
  metrics: Record<string, number>;
}

export interface DashboardOverview {
  stats: DashboardStats;
  farms: FarmSummary[];
  recentAlerts: Alert[];
  recentReadings: TelemetryReading[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${API_BASE_URL}/dashboard/stats`);
  }

  getOverview(): Observable<DashboardOverview> {
    return this.http.get<DashboardOverview>(`${API_BASE_URL}/dashboard/overview`);
  }
}
