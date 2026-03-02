import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
    selector: 'app-sign-in',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Sign In</h2>
        <form [formGroup]="authForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" formControlName="email" placeholder="Enter your email">
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" formControlName="password" placeholder="Enter password">
          </div>
          <button type="submit" [disabled]="!authForm.valid">Sign In</button>
        </form>
        <p class="switch-auth">
          Don't have an account? <a routerLink="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  `,
    styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      min-height: 60vh;
    }

    .auth-card {
      background: var(--surface-color);
      padding: 2rem;
      border-radius: var(--border-radius);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
    }

    h2 {
      text-align: center;
      color: var(--primary-color);
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      color: var(--text-color);
    }

    input {
      width: 100%;
      padding: 0.8rem;
      border: 1px solid var(--secondary-color);
      border-radius: var(--border-radius);
      background: var(--background-color);
      color: var(--text-color);
    }

    button {
      width: 100%;
      padding: 1rem;
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: var(--border-radius);
      cursor: pointer;
      font-weight: bold;
      transition: opacity 0.2s;
    }

    button:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .switch-auth {
      text-align: center;
      margin-top: 1rem;
    }

    a {
      color: var(--primary-color);
      text-decoration: none;
    }
  `]
})
export class SignInComponent {
    authForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.authForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.authForm.valid) {
            const { email, password } = this.authForm.value;
            this.authService.login(email, password).subscribe(success => {
                if (!success) {
                    alert('Login failed. Try an email with "@".');
                }
            });
        }
    }
}
