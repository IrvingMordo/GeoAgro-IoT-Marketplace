import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex bg-canvas">
      <aside class="hidden lg:flex w-72 flex-col bg-brand text-white shrink-0">
        <div class="px-6 py-8 border-b border-white/10">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg font-display font-bold">
              G
            </div>
            <div>
              <p class="font-display font-semibold text-lg leading-tight">GeoAgro</p>
              <p class="text-xs text-white/50 tracking-wide uppercase">IoT & Marketplace</p>
            </div>
          </div>
        </div>

        <nav class="flex-1 px-4 py-6 space-y-1">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="nav-item-active"
              class="nav-item group"
            >
              <span class="text-base opacity-80 group-hover:opacity-100">{{ item.icon }}</span>
              <div>
                <p class="leading-tight">{{ item.label }}</p>
                <p class="text-[11px] text-white/40 font-normal">{{ item.description }}</p>
              </div>
            </a>
          }
        </nav>

        <div class="px-4 py-6 border-t border-white/10">
          @if (authService.currentUser(); as user) {
            <div class="px-4 py-3 rounded-xl bg-white/10 mb-3">
              <p class="text-sm font-medium truncate">{{ user.fullName }}</p>
              <p class="text-xs text-white/50 truncate">{{ user.email }}</p>
            </div>
          }
          <button
            type="button"
            (click)="logout()"
            class="w-full nav-item text-left text-white/60 hover:text-white"
          >
            <span>↩</span>
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="flex-1 flex flex-col min-w-0">
        <header class="lg:hidden sticky top-0 z-20 bg-surface/90 backdrop-blur-md border-b border-line px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-brand text-white flex items-center justify-center text-sm font-display font-bold">G</div>
            <span class="font-display font-semibold text-brand">GeoAgro</span>
          </div>
          <button type="button" (click)="logout()" class="text-sm text-ink-muted">Salir</button>
        </header>

        <nav class="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-surface border-t border-line flex justify-around py-2 px-1 safe-area-pb">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="text-brand"
              class="flex flex-col items-center gap-0.5 px-3 py-1.5 text-ink-faint text-xs"
            >
              <span class="text-lg">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>

        <main class="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: '◈', description: 'Monitoreo en vivo' },
    { path: '/marketplace', label: 'Marketplace', icon: '◇', description: 'Catálogo agrícola' },
    { path: '/alerts', label: 'Alertas', icon: '△', description: 'Historial de anomalías' },
  ];

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
