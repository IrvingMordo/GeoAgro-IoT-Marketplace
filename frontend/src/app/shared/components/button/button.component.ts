import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [class]="variantClasses"
    >
      <ng-content />
    </button>
  `,
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() variant: 'primary' | 'secondary' | 'ghost' = 'primary';
  @Input() fullWidth = true;

  get variantClasses(): string {
    const width = this.fullWidth ? 'w-full' : 'w-auto';
    const base = `inline-flex items-center justify-center ${width} px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`;

    const variants: Record<string, string> = {
      primary: 'bg-brand text-white hover:bg-brand-light shadow-soft hover:shadow-card',
      secondary: 'bg-accent text-white hover:bg-accent-light shadow-soft',
      ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-canvas border border-line',
    };

    return `${base} ${variants[this.variant]}`;
  }
}
