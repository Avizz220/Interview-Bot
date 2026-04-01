import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-action-button',
  standalone: true,
  imports: [RouterLink],
  template: `
    <button [attr.type]="type()" [class]="classes()" [routerLink]="routerLinkValue()">
      <span>{{ label() }}</span>
      <span class="icon" aria-hidden="true">{{ icon() }}</span>
    </button>
  `,
  styles: [
    `
      button {
        border: 0;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        cursor: pointer;
        font: 600 0.95rem/1 'Space Grotesk', sans-serif;
        padding: 0.85rem 1.2rem;
        transition: transform 180ms ease, box-shadow 180ms ease, background 220ms ease;
      }

      button:hover {
        transform: translateY(-1px);
      }

      .icon {
        font-size: 1rem;
      }

      .tone-primary {
        color: #08131f;
        background: linear-gradient(120deg, #ffc247, #ff9254);
        box-shadow: 0 12px 24px rgba(255, 146, 84, 0.35);
      }

      .tone-secondary {
        color: #cce0f5;
        border: 1px solid rgba(166, 202, 235, 0.35);
        background: rgba(11, 28, 46, 0.55);
        backdrop-filter: blur(6px);
      }

      .full {
        width: 100%;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActionButtonComponent {
  readonly label = input.required<string>();
  readonly icon = input('->');
  readonly tone = input<'primary' | 'secondary'>('primary');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly fullWidth = input(false);
  readonly routerLinkValue = input<string | null>(null);

  readonly classes = computed(() => {
    const fullClass = this.fullWidth() ? ' full' : '';
    return `tone-${this.tone()}${fullClass}`;
  });
}
