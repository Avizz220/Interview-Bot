import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-app-logo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a class="logo" routerLink="/">
      <span class="glyph" aria-hidden="true"></span>
      <span class="text-wrap">
        <span class="title">Interview Forge</span>
        <span class="subtitle">{{ subtitle() }}</span>
      </span>
    </a>
  `,
  styles: [
    `
      .logo {
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        text-decoration: none;
      }

      .glyph {
        width: 2.1rem;
        height: 2.1rem;
        border-radius: 0.7rem;
        background: conic-gradient(from 45deg, #00b3a4, #ffc247, #f45f34, #00b3a4);
        box-shadow: 0 10px 24px rgba(0, 179, 164, 0.35);
        position: relative;
      }

      .glyph::after {
        content: '';
        position: absolute;
        inset: 0.25rem;
        border-radius: 0.45rem;
        background: #08131f;
      }

      .text-wrap {
        display: grid;
        gap: 0.05rem;
      }

      .title {
        color: #f7fbff;
        font: 700 0.98rem/1.1 'Space Grotesk', sans-serif;
        letter-spacing: 0.02em;
      }

      .subtitle {
        color: #92abc0;
        font: 500 0.72rem/1.2 'Space Grotesk', sans-serif;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppLogoComponent {
  readonly subtitle = input('Career Intelligence Studio');
}
