import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActionButtonComponent } from '../../shared/components/action-button/action-button.component';
import { AuthShellComponent } from '../../shared/components/auth-shell/auth-shell.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, ActionButtonComponent, AuthShellComponent],
  template: `
    <div class="auth-page">
      <app-auth-shell
        title="Welcome Back"
        subtitle="Continue your interview preparation journey."
        footerText="Need an account? Create one"
        footerRoute="/signup"
      >
        <form [formGroup]="form" class="form-grid">
          <label>
            <span>Email</span>
            <input type="email" formControlName="email" placeholder="you@example.com" />
          </label>

          <label>
            <span>Password</span>
            <input type="password" formControlName="password" placeholder="Enter password" />
          </label>

          <app-action-button label="Login" icon=">" type="submit" [fullWidth]="true"></app-action-button>
          <app-action-button label="Login with Google" icon="G" tone="secondary" [fullWidth]="true"></app-action-button>
        </form>
      </app-auth-shell>
    </div>
  `,
  styleUrl: './auth-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPageComponent {
  readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] })
  });
}
