import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActionButtonComponent } from '../../shared/components/action-button/action-button.component';
import { AppLogoComponent } from '../../shared/components/app-logo/app-logo.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [RouterLink, ActionButtonComponent, AppLogoComponent],
  template: `
    <div class="page-wrap">
      <header class="topbar reveal-up">
        <app-app-logo></app-app-logo>
        <nav>
          <a routerLink="/login">Login</a>
          <a routerLink="/signup">Sign Up</a>
        </nav>
      </header>

      <main class="hero reveal-up delay-1">
        <section>
          <p class="tag">AI Interview Preparation</p>
          <h1>Turn your CV into realistic interview sessions.</h1>
          <p class="copy">
            Upload your CV, project folders, and certifications. The platform analyzes your profile deeply and creates
            personalized questions that match real industry expectations.
          </p>
          <div class="actions">
            <app-action-button label="Create Account" icon=">" tone="primary" routerLinkValue="/signup"></app-action-button>
            <app-action-button
              label="Preview Workspace"
              icon="~"
              tone="secondary"
              routerLinkValue="/workspace"
            ></app-action-button>
          </div>
        </section>

        <aside class="feature-grid">
          <article>
            <h3>Context Aware Questioning</h3>
            <p>Questions are generated from your projects, achievements, and technical stack.</p>
          </article>
          <article>
            <h3>Multi-Document Analysis</h3>
            <p>CV + certificates + Git repos + portfolio docs are analyzed in one intelligence graph.</p>
          </article>
          <article>
            <h3>Focused Skill Gaps</h3>
            <p>Get clear feedback areas for communication, domain depth, and engineering maturity.</p>
          </article>
        </aside>
      </main>
    </div>
  `,
  styleUrl: './landing-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LandingPageComponent {}
