import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import * as L from 'leaflet';
import { FarmSummary } from '../../../../core/services/dashboard.service';

@Component({
  selector: 'app-farm-map',
  standalone: true,
  template: `
    <div class="relative rounded-xl overflow-hidden border border-line">
      <div #mapContainer class="w-full h-96"></div>
      <div class="absolute top-4 left-4 bg-surface/95 backdrop-blur-sm rounded-xl px-3 py-2 border border-line shadow-soft text-xs">
        <span class="font-semibold text-ink">{{ farms.length }}</span>
        <span class="text-ink-muted"> fincas monitoreadas</span>
      </div>
    </div>
  `,
})
export class FarmMapComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;
  @Input() farms: FarmSummary[] = [];

  private map: L.Map | null = null;
  private markersLayer: L.LayerGroup | null = null;

  ngAfterViewInit(): void {
    this.initMap();
    this.renderMarkers();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['farms'] && this.map) {
      this.renderMarkers();
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = null;
  }

  private initMap(): void {
    this.map = L.map(this.mapContainer.nativeElement, { zoomControl: false }).setView([21.5, -102.0], 5);
    L.control.zoom({ position: 'topright' }).addTo(this.map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);
    setTimeout(() => this.map?.invalidateSize(), 150);
  }

  private renderMarkers(): void {
    if (!this.map || !this.markersLayer) return;

    this.markersLayer.clearLayers();

    const points: L.LatLngExpression[] = [];

    for (const farm of this.farms) {
      if (farm.latitude == null || farm.longitude == null) continue;

      const coords: L.LatLngExpression = [farm.latitude, farm.longitude];
      points.push(coords);

      const color = this.markerColor(farm.status);
      const icon = L.divIcon({
        className: '',
        html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.2)"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      L.marker(coords, { icon })
        .bindPopup(`
          <strong>${farm.name}</strong><br>
          <span style="color:#5C6B62">${farm.region} · ${farm.cropType}</span><br>
          <span style="color:#5C6B62">Humedad: ${farm.latestHumidity ?? '—'}%</span>
        `)
        .addTo(this.markersLayer);
    }

    if (points.length > 1) {
      this.map.fitBounds(L.latLngBounds(points), { padding: [40, 40] });
    } else if (points.length === 1) {
      this.map.setView(points[0], 10);
    }

    setTimeout(() => this.map?.invalidateSize(), 100);
  }

  private markerColor(status: string): string {
    const map: Record<string, string> = {
      ACTIVE: '#40916C',
      WARNING: '#BC6C25',
      CRITICAL: '#9B2226',
    };
    return map[status] ?? '#2D6A4F';
  }
}
