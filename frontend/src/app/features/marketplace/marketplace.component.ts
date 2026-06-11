import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../shared/components/card/card.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { Product, ProductRequest, ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-marketplace',
  standalone: true,
  imports: [CardComponent, ButtonComponent, CurrencyPipe, FormsModule],
  template: `
    <div class="px-6 py-8 lg:px-10 lg:py-10 max-w-7xl mx-auto">
      <header class="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-accent uppercase tracking-widest mb-2">Comercio justo</p>
          <h1 class="font-display text-3xl lg:text-4xl font-semibold text-ink">Marketplace</h1>
          <p class="text-ink-muted mt-2">Productos agrícolas de productores verificados</p>
        </div>
        <app-button variant="primary" [fullWidth]="false" (click)="openCreateForm()">
          + Nuevo producto
        </app-button>
      </header>

      @if (showForm()) {
        <div class="mb-8">
          <app-card [title]="editingId() ? 'Editar producto' : 'Publicar producto'"
                    [subtitle]="editingId() ? 'Actualiza la información del catálogo' : 'Agrega un nuevo producto al marketplace'">
            <form class="space-y-5" (ngSubmit)="saveProduct()">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Nombre</label>
                  <input type="text" [(ngModel)]="form.name" name="name" required class="input-field" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Precio (MXN)</label>
                  <input type="number" [(ngModel)]="form.price" name="price" required min="0.01" step="0.01" class="input-field" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Vendedor</label>
                  <input type="text" [(ngModel)]="form.sellerId" name="sellerId" required class="input-field" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Stock</label>
                  <input type="number" [(ngModel)]="form.stock" name="stock" required min="0" class="input-field" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Unidad</label>
                  <input type="text" [(ngModel)]="form.unitType" name="unitType" required class="input-field" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">Especificación</label>
                  <input type="text" [(ngModel)]="specInput" name="specInput" placeholder="tipo:Orgánico" class="input-field" />
                </div>
              </div>

              @if (formError()) {
                <p class="text-sm text-danger bg-danger-wash px-4 py-3 rounded-xl">{{ formError() }}</p>
              }

              <div class="flex gap-3">
                <app-button type="submit" [disabled]="saving()" [fullWidth]="false">
                  {{ saving() ? 'Guardando...' : 'Guardar producto' }}
                </app-button>
                <button type="button" (click)="closeForm()" class="px-5 py-2.5 text-sm text-ink-muted hover:text-ink">
                  Cancelar
                </button>
              </div>
            </form>
          </app-card>
        </div>
      }

      @if (loading()) {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (i of [1,2,3]; track i) {
            <div class="bg-surface rounded-2xl border border-line p-6 animate-pulse">
              <div class="h-4 bg-line rounded w-2/3 mb-4"></div>
              <div class="h-8 bg-line rounded w-1/2 mb-3"></div>
              <div class="h-3 bg-line rounded w-full"></div>
            </div>
          }
        </div>
      } @else if (products().length === 0) {
        <app-card title="Catálogo vacío" subtitle="Aún no hay productos publicados">
          <p class="text-ink-muted text-sm">Publica el primer producto con el botón de arriba.</p>
        </app-card>
      } @else {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (product of products(); track product.id) {
            <article class="group bg-surface rounded-2xl border border-line overflow-hidden shadow-soft hover:shadow-card transition-all duration-300">
              <div class="h-1.5 bg-gradient-to-r from-brand to-brand-soft"></div>
              <div class="p-6">
                <div class="flex items-start justify-between gap-3 mb-4">
                  <h3 class="font-display text-lg font-semibold text-ink leading-snug">{{ product.name }}</h3>
                  <span class="shrink-0 text-xs font-medium px-2 py-1 rounded-lg bg-brand-mist text-brand">
                    {{ product.stock }} uds
                  </span>
                </div>

                <p class="font-display text-2xl font-semibold text-brand">
                  {{ product.price | currency:'MXN':'symbol':'1.2-2' }}
                  <span class="text-sm font-sans font-normal text-ink-faint">/ {{ product.unitType }}</span>
                </p>

                @if (product.specifications) {
                  <div class="mt-4 flex flex-wrap gap-1.5">
                    @for (spec of getSpecEntries(product); track spec.key) {
                      <span class="text-xs bg-accent-wash text-accent px-2.5 py-1 rounded-lg font-medium">
                        {{ spec.key }}: {{ spec.value }}
                      </span>
                    }
                  </div>
                }

                <div class="flex gap-4 mt-5 pt-4 border-t border-line opacity-0 group-hover:opacity-100 transition-opacity">
                  <button type="button" (click)="openEditForm(product)"
                          class="text-xs font-semibold text-brand hover:underline">
                    Editar
                  </button>
                  <button type="button" (click)="removeProduct(product.id)"
                          class="text-xs font-semibold text-danger hover:underline">
                    Eliminar
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </div>
  `,
})
export class MarketplaceComponent implements OnInit {
  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly showForm = signal(false);
  readonly editingId = signal<string | null>(null);
  readonly saving = signal(false);
  readonly formError = signal('');

  form: ProductRequest = this.emptyForm();
  specInput = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  getSpecEntries(product: Product): { key: string; value: string }[] {
    return Object.entries(product.specifications ?? {}).map(([key, value]) => ({ key, value }));
  }

  openCreateForm(): void {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.specInput = '';
    this.formError.set('');
    this.showForm.set(true);
  }

  openEditForm(product: Product): void {
    this.editingId.set(product.id);
    this.form = {
      name: product.name,
      price: product.price,
      sellerId: product.sellerId,
      stock: product.stock,
      unitType: product.unitType,
      specifications: { ...product.specifications },
    };
    this.specInput = '';
    this.formError.set('');
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.formError.set('');
  }

  saveProduct(): void {
    this.saving.set(true);
    this.formError.set('');

    const payload = this.buildPayload();
    const id = this.editingId();
    const request = id
      ? this.productService.update(id, payload)
      : this.productService.create(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.loadProducts();
      },
      error: (err) => {
        this.saving.set(false);
        this.formError.set(err.error?.message ?? 'Error al guardar el producto');
      },
    });
  }

  removeProduct(id: string): void {
    if (!confirm('¿Eliminar este producto?')) {
      return;
    }

    this.productService.delete(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => alert(err.error?.message ?? 'Error al eliminar'),
    });
  }

  private loadProducts(): void {
    this.loading.set(true);
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  private buildPayload(): ProductRequest {
    const specifications = { ...this.form.specifications };
    if (this.specInput.includes(':')) {
      const [key, ...rest] = this.specInput.split(':');
      specifications[key.trim()] = rest.join(':').trim();
    }
    return { ...this.form, specifications };
  }

  private emptyForm(): ProductRequest {
    return {
      name: '',
      price: 0,
      sellerId: 'seller-demo',
      stock: 0,
      unitType: 'kg',
      specifications: {},
    };
  }
}
