import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ButtonComponent],
  template: `
    <div class="min-h-screen flex">
      <section class="hidden lg:flex lg:w-[52%] bg-brand-gradient relative overflow-hidden">
        <div class="absolute inset-0 bg-mesh"></div>
        <div class="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-white w-full">
          <div>
            <div class="inline-flex items-center gap-3 mb-16">
              <div class="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center font-display text-xl font-bold">
                G
              </div>
              <div>
                <p class="font-display text-2xl font-semibold">GeoAgro</p>
                <p class="text-sm text-white/60 tracking-widest uppercase">Plataforma agrícola</p>
              </div>
            </div>

            <h1 class="font-display text-4xl xl:text-5xl font-semibold leading-tight max-w-lg">
              Monitoreo inteligente para cultivos del futuro
            </h1>
            <p class="mt-6 text-lg text-white/70 max-w-md leading-relaxed">
              Sensores IoT, alertas en tiempo real y comercio justo en una sola plataforma profesional.
            </p>
          </div>

          <div class="space-y-4">
            @for (feature of features; track feature.title) {
              <div class="flex items-start gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                <span class="text-accent-light text-xl mt-0.5">{{ feature.icon }}</span>
                <div>
                  <p class="font-medium">{{ feature.title }}</p>
                  <p class="text-sm text-white/60 mt-0.5">{{ feature.desc }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <section class="flex-1 flex items-center justify-center px-6 py-12 bg-canvas">
        <div class="w-full max-w-md">
          <div class="lg:hidden mb-10 text-center">
            <div class="inline-flex items-center gap-2 mb-4">
              <div class="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center font-display font-bold">G</div>
              <span class="font-display text-xl font-semibold text-brand">GeoAgro</span>
            </div>
            <p class="text-ink-muted text-sm">Accede a tu panel de control</p>
          </div>

          <div class="bg-surface rounded-3xl border border-line shadow-lift p-8">
            <div class="mb-8">
              <h2 class="font-display text-2xl font-semibold text-ink">
                {{ isRegister() ? 'Crear cuenta' : 'Bienvenido' }}
              </h2>
              <p class="text-ink-muted text-sm mt-1">
                {{ isRegister() ? 'Únete a la plataforma GeoAgro' : 'Ingresa tus credenciales para continuar' }}
              </p>
            </div>

            <form class="space-y-5" (ngSubmit)="submit()">
              @if (isRegister()) {
                <div>
                  <label class="block text-sm font-medium text-ink mb-1.5">Nombre completo</label>
                  <input type="text" [(ngModel)]="fullName" name="fullName" required class="input-field" />
                </div>
              }

              <div>
                <label class="block text-sm font-medium text-ink mb-1.5">Correo electrónico</label>
                <input type="email" [(ngModel)]="email" name="email" required class="input-field" placeholder="tu@email.com" />
              </div>

              <div>
                <label class="block text-sm font-medium text-ink mb-1.5">Contraseña</label>
                <input type="password" [(ngModel)]="password" name="password" required minlength="6" class="input-field" placeholder="••••••••" />
              </div>

              @if (error()) {
                <div class="text-sm text-danger bg-danger-wash border border-danger/10 px-4 py-3 rounded-xl">
                  {{ error() }}
                </div>
              }

              <app-button type="submit" [disabled]="loading()">
                {{ loading() ? 'Procesando...' : (isRegister() ? 'Crear cuenta' : 'Iniciar sesión') }}
              </app-button>
            </form>

            <p class="text-sm text-ink-muted text-center mt-6">
              @if (isRegister()) {
                ¿Ya tienes cuenta?
                <button type="button" class="text-brand font-medium hover:underline ml-1" (click)="toggleMode()">Inicia sesión</button>
              } @else {
                ¿Primera vez aquí?
                <button type="button" class="text-brand font-medium hover:underline ml-1" (click)="toggleMode()">Regístrate</button>
              }
            </p>

            @if (!isRegister()) {
              <div class="mt-6 p-4 rounded-xl bg-brand-mist/50 border border-brand-soft/10">
                <p class="text-xs text-ink-muted text-center">
                  <span class="font-medium text-brand">Cuenta demo:</span>
                  demo&#64;geoagro.com · demo123
                </p>
              </div>
            }
          </div>
        </div>
      </section>
    </div>
  `,
})
export class LoginComponent {
  email = '';
  password = '';
  fullName = '';
  readonly isRegister = signal(false);
  readonly loading = signal(false);
  readonly error = signal('');

  readonly features = [
    { icon: '◈', title: 'Dashboard en tiempo real', desc: 'Mapa interactivo y métricas de sensores IoT' },
    { icon: '△', title: 'Alertas inteligentes', desc: 'Notificaciones SSE ante anomalías en el campo' },
    { icon: '◇', title: 'Marketplace justo', desc: 'Comercio directo de productos agrícolas' },
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  toggleMode(): void {
    this.isRegister.update((v) => !v);
    this.error.set('');
  }

  submit(): void {
    this.loading.set(true);
    this.error.set('');

    const request = this.isRegister()
      ? this.authService.register(this.email, this.password, this.fullName)
      : this.authService.login(this.email, this.password);

    request.subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message ?? 'Credenciales inválidas. Intenta de nuevo.');
      },
    });
  }
}
