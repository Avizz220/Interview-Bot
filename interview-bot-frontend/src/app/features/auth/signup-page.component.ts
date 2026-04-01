import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActionButtonComponent } from '../../shared/components/action-button/action-button.component';
import { AuthShellComponent } from '../../shared/components/auth-shell/auth-shell.component';

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [ReactiveFormsModule, ActionButtonComponent, AuthShellComponent],
  template: `
    <div class="auth-page">
      <app-auth-shell
        title="Create Your Account"
        subtitle="Start personalized CV-driven interview practice."
        footerText="Already have an account? Login"
        footerRoute="/login"
      >
        <form [formGroup]="form" class="form-grid">
          <label>
            <span>Full Name</span>
            <input type="text" formControlName="name" placeholder="Your name" />
          </label>

          <label>
            <span>Email</span>
            <input type="email" formControlName="email" placeholder="you@example.com" />
          </label>

          <label>
            <span>Password</span>
            <input type="password" formControlName="password" placeholder="Create password" />
          </label>

          <app-action-button label="Create Account" icon=">" type="submit" [fullWidth]="true"></app-action-button>
          <app-action-button label="Sign up with Google" icon="G" tone="secondary" [fullWidth]="true"></app-action-button>
        </form>
      </app-auth-shell>
    </div>
  `,
  styleUrl: './auth-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignupPageComponent {
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] })
  });
}
