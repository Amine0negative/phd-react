import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <!-- Animated Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div class="absolute inset-0 opacity-20" 
             [style.background-image]="'url(\"data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%239C92AC\\' fill-opacity=\\'0.1\\'%3E%3Ccircle cx=\\'30\\' cy=\\'30\\' r=\\'2\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")'">
        </div>
      </div>

      <!-- Floating Particles -->
      <div class="absolute inset-0 overflow-hidden">
        <div *ngFor="let particle of particles; let i = index" 
             class="absolute w-2 h-2 bg-white/20 rounded-full"
             [style.left.%]="particle.left"
             [style.top.%]="particle.top"
             [@float]="'in'">
        </div>
      </div>

      <!-- Main Content -->
      <div class="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div class="max-w-6xl w-full">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <!-- Left Side - Branding -->
            <div class="text-center lg:text-left" [@slideInLeft]="'in'">
              <div class="mb-8">
                <h1 class="text-6xl font-bold text-white mb-4">
                  PhD Tracking
                  <span class="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Portal
                  </span>
                </h1>
                <p class="text-xl text-white/80 leading-relaxed">
                  Streamline your PhD journey with our comprehensive tracking system. 
                  Manage documents, track progress, and stay organized throughout your academic career.
                </p>
              </div>
              
              <div class="space-y-4">
                <div class="flex items-center space-x-3 text-white/80">
                  <mat-icon class="text-green-400">check_circle</mat-icon>
                  <span>Document Management</span>
                </div>
                <div class="flex items-center space-x-3 text-white/80">
                  <mat-icon class="text-green-400">check_circle</mat-icon>
                  <span>Progress Tracking</span>
                </div>
                <div class="flex items-center space-x-3 text-white/80">
                  <mat-icon class="text-green-400">check_circle</mat-icon>
                  <span>Automated Workflows</span>
                </div>
              </div>
            </div>

            <!-- Right Side - Login Form -->
            <div class="w-full max-w-md mx-auto" [@slideInRight]="'in'">
              <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div class="text-center mb-8">
                  <h2 class="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                  <p class="text-white/80">Sign in to your account</p>
                </div>

                <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Email</mat-label>
                    <input matInput type="email" formControlName="email" placeholder="Enter your email">
                    <mat-icon matSuffix>email</mat-icon>
                    <mat-error *ngIf="loginForm.get('email')?.hasError('required')">
                      Email is required
                    </mat-error>
                    <mat-error *ngIf="loginForm.get('email')?.hasError('email')">
                      Please enter a valid email
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Password</mat-label>
                    <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" placeholder="Enter your password">
                    <button mat-icon-button matSuffix (click)="hidePassword = !hidePassword" type="button">
                      <mat-icon>{{hidePassword ? 'visibility_off' : 'visibility'}}</mat-icon>
                    </button>
                    <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                      Password is required
                    </mat-error>
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Role</mat-label>
                    <mat-select formControlName="role">
                      <mat-option value="student">Student</mat-option>
                      <mat-option value="admin">Admin</mat-option>
                      <mat-option value="director">Director</mat-option>
                    </mat-select>
                    <mat-error *ngIf="loginForm.get('role')?.hasError('required')">
                      Role is required
                    </mat-error>
                  </mat-form-field>

                  <button mat-raised-button color="primary" type="submit" 
                          class="w-full py-3 text-lg font-semibold"
                          [disabled]="loginForm.invalid">
                    Sign In
                  </button>
                </form>

                <!-- Test Accounts -->
                <div class="mt-8 pt-6 border-t border-white/20">
                  <p class="text-white/60 text-sm text-center mb-4">Test Accounts</p>
                  <div class="space-y-2">
                    <button mat-stroked-button class="w-full text-white border-white/30" 
                            (click)="fillTestAccount('student')">
                      Student Account
                    </button>
                    <button mat-stroked-button class="w-full text-white border-white/30" 
                            (click)="fillTestAccount('admin')">
                      Admin Account
                    </button>
                    <button mat-stroked-button class="w-full text-white border-white/30" 
                            (click)="fillTestAccount('director')">
                      Director Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .min-h-screen { min-height: 100vh; }
    .bg-gradient-to-br { background: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
    .from-slate-900 { --tw-gradient-from: #0f172a; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(15, 23, 42, 0)); }
    .via-purple-900 { --tw-gradient-to: rgba(88, 28, 135, 0); --tw-gradient-stops: var(--tw-gradient-from), #581c87, var(--tw-gradient-to, rgba(88, 28, 135, 0)); }
    .to-slate-900 { --tw-gradient-to: #0f172a; }
    .relative { position: relative; }
    .overflow-hidden { overflow: hidden; }
    .absolute { position: absolute; }
    .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
    .opacity-20 { opacity: 0.2; }
    .z-10 { z-index: 10; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    .lg\\:px-8 { padding-left: 2rem; padding-right: 2rem; }
    .max-w-6xl { max-width: 72rem; }
    .w-full { width: 100%; }
    .grid { display: grid; }
    .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    .lg\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .gap-8 { gap: 2rem; }
    .text-center { text-align: center; }
    .lg\\:text-left { text-align: left; }
    .mb-8 { margin-bottom: 2rem; }
    .text-6xl { font-size: 3.75rem; line-height: 1; }
    .font-bold { font-weight: 700; }
    .text-white { color: #ffffff; }
    .mb-4 { margin-bottom: 1rem; }
    .bg-gradient-to-r { background: linear-gradient(to right, var(--tw-gradient-stops)); }
    .from-blue-400 { --tw-gradient-from: #60a5fa; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(96, 165, 250, 0)); }
    .to-purple-400 { --tw-gradient-to: #c084fc; }
    .bg-clip-text { background-clip: text; }
    .text-transparent { color: transparent; }
    .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
    .text-white\\/80 { color: rgba(255, 255, 255, 0.8); }
    .leading-relaxed { line-height: 1.625; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .space-x-3 > * + * { margin-left: 0.75rem; }
    .text-white\\/80 { color: rgba(255, 255, 255, 0.8); }
    .max-w-md { max-width: 28rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .bg-white\\/10 { background-color: rgba(255, 255, 255, 0.1); }
    .backdrop-blur-md { backdrop-filter: blur(12px); }
    .rounded-2xl { border-radius: 1rem; }
    .p-8 { padding: 2rem; }
    .border { border-width: 1px; }
    .border-white\\/20 { border-color: rgba(255, 255, 255, 0.2); }
    .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
    .text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    .space-y-6 > * + * { margin-top: 1.5rem; }
    .w-full { width: 100%; }
    .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
    .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
    .font-semibold { font-weight: 600; }
    .mt-8 { margin-top: 2rem; }
    .pt-6 { padding-top: 1.5rem; }
    .border-t { border-top-width: 1px; }
    .text-white\\/60 { color: rgba(255, 255, 255, 0.6); }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .mb-4 { margin-bottom: 1rem; }
    .space-y-2 > * + * { margin-top: 0.5rem; }
    .border-white\\/30 { border-color: rgba(255, 255, 255, 0.3); }
  `],
  animations: [
    trigger('slideInLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('float', [
      state('in', style({ transform: 'translateY(0)', opacity: 0.3 })),
      transition(':enter', [
        style({ transform: 'translateY(30px)', opacity: 0 }),
        animate('3s ease-in-out', style({ transform: 'translateY(-30px)', opacity: 0.8 })),
        animate('3s ease-in-out', style({ transform: 'translateY(0)', opacity: 0.3 }))
      ])
    ])
  ]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  hidePassword = true;
  particles: Array<{left: number, top: number}> = [];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      role: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.generateParticles();
  }

  generateParticles() {
    for (let i = 0; i < 20; i++) {
      this.particles.push({
        left: Math.random() * 100,
        top: Math.random() * 100
      });
    }
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { role } = this.loginForm.value;
      
      // Navigate based on role
      switch (role) {
        case 'student':
          this.router.navigate(['/student/dashboard']);
          break;
        case 'admin':
          this.router.navigate(['/admin/dashboard']);
          break;
        case 'director':
          this.router.navigate(['/director/dashboard']);
          break;
      }
    }
  }

  fillTestAccount(role: string) {
    this.loginForm.patchValue({
      email: `${role}@university.edu`,
      password: 'password123',
      role: role
    });
  }
}
