import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { MarketplaceComponent } from './features/marketplace/marketplace.component';
import { AlertsComponent } from './features/alerts/alerts.component';
import { LoginComponent } from './features/auth/login.component';
import { MainLayoutComponent } from './shared/layouts/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'marketplace', component: MarketplaceComponent },
      { path: 'alerts', component: AlertsComponent },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
