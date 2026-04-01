import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppLogoComponent } from '../app-logo/app-logo.component';

@Component({
  selector: 'app-auth-shell',
  standalone: true,
  imports: [RouterLink, AppLogoComponent],
  template: `
    <section class="auth-shell reveal-up">
      <header>
        <app-app-logo subtitle="Interview Preparation Platform"></app-app-logo>
      </header>

      <article class="panel">
        <h1>{{ title() }}</h1>
        <p>{{ subtitle() }}</p>
        <ng-content></ng-content>
        <a class="footer-link" [routerLink]="footerRoute()">{{ footerText() }}</a>
      </article>
    </section>
  `,
  styles: [
    `
      .auth-shell {
        width: min(480px, 100%);
        display: grid;
        gap: 1rem;
      }

      .panel {
        border-radius: 1.25rem;
        padding: 1.5rem;
        border: 1px solid rgba(170, 201, 231, 0.28);
        background: linear-gradient(145deg, rgba(10, 27, 45, 0.92), rgba(10, 20, 34, 0.88));
        backdrop-filter: blur(10px);
        box-shadow: 0 24px 60px rgba(2, 10, 20, 0.45);
        display: grid;
        gap: 0.95rem;
      }

      h1 {
        margin: 0;
        color: #f3f9ff;
        font: 700 clamp(1.4rem, 1.8vw, 1.9rem)/1.1 'Space Grotesk', sans-serif;
      }

      p {
        margin: 0;
        color: #9eb4c8;
        font: 500 0.92rem/1.45 'Space Grotesk', sans-serif;
      }

      .footer-link {
        color: #7fd6d2;
        text-decoration: none;
        font: 600 0.86rem/1.2 'Space Grotesk', sans-serif;
        justify-self: start;
      }

      .footer-link:hover {
        text-decoration: underline;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuthShellComponent {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly footerText = input.required<string>();
  readonly footerRoute = input.required<string>();
}
