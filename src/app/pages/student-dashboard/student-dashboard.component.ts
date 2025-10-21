import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressBarModule,
    MatChipsModule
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

      <!-- Navigation -->
      <nav class="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <mat-icon class="text-white mr-3">school</mat-icon>
              <h1 class="text-xl font-bold text-white">PhD Tracking Portal</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a href="/student/dashboard" class="text-white/80 hover:text-white transition-colors">Dashboard</a>
              <a href="/student/profile" class="text-white/80 hover:text-white transition-colors">Profile</a>
              <button class="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors">
                Profile
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="text-center mb-8" [@fadeInUp]="'in'">
          <h2 class="text-4xl font-bold text-white mb-4">
            Welcome back, John!
          </h2>
          <p class="text-white/80 text-lg">
            Track your PhD progress and manage your academic journey
          </p>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div *ngFor="let stat of stats; let i = index" 
               class="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
               [@slideInUp]="'in'"
               [style.animation-delay.ms]="i * 100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-white/80 text-sm font-medium">{{stat.title}}</p>
                <p class="text-3xl font-bold text-white mt-2">{{stat.value}}</p>
                <p class="text-green-400 text-sm mt-1">{{stat.change}} from last month</p>
              </div>
              <div class="p-3 rounded-lg" [ngClass]="stat.bgColor">
                <mat-icon [ngClass]="stat.color">{{stat.icon}}</mat-icon>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Progress Overview -->
          <div class="lg:col-span-2">
            <mat-card class="bg-white/10 backdrop-blur-md border border-white/20" [@slideInLeft]="'in'">
              <mat-card-header>
                <mat-card-title class="text-white text-xl font-semibold">Progress Overview</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="space-y-6">
                  <div *ngFor="let progress of progressItems" class="space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="text-white font-medium">{{progress.title}}</span>
                      <span class="text-white/80 text-sm">{{progress.percentage}}%</span>
                    </div>
                    <mat-progress-bar 
                      mode="determinate" 
                      [value]="progress.percentage"
                      class="h-2 rounded-full">
                    </mat-progress-bar>
                    <div class="flex items-center justify-between text-sm">
                      <span class="text-white/60">{{progress.completed}}/{{progress.total}} completed</span>
                      <span class="text-green-400" *ngIf="progress.percentage === 100">✓ Complete</span>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>

          <!-- Quick Actions -->
          <div class="space-y-6">
            <mat-card class="bg-white/10 backdrop-blur-md border border-white/20" [@slideInRight]="'in'">
              <mat-card-header>
                <mat-card-title class="text-white text-lg font-semibold">Quick Actions</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="space-y-3">
                  <button *ngFor="let action of quickActions" 
                          mat-raised-button 
                          class="w-full justify-start"
                          [color]="action.color"
                          (click)="navigateTo(action.route)">
                    <mat-icon class="mr-3">{{action.icon}}</mat-icon>
                    {{action.title}}
                  </button>
                </div>
              </mat-card-content>
            </mat-card>

            <!-- Recent Activity -->
            <mat-card class="bg-white/10 backdrop-blur-md border border-white/20" [@slideInRight]="'in'">
              <mat-card-header>
                <mat-card-title class="text-white text-lg font-semibold">Recent Activity</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="space-y-4">
                  <div *ngFor="let activity of recentActivity" class="flex items-start space-x-3">
                    <div class="flex-shrink-0 mt-1">
                      <mat-icon [ngClass]="activity.iconColor">{{activity.icon}}</mat-icon>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-white text-sm">{{activity.description}}</p>
                      <p class="text-white/60 text-xs">{{activity.time}}</p>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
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
    .max-w-7xl { max-width: 80rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .sm\\:px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    .lg\\:px-8 { padding-left: 2rem; padding-right: 2rem; }
    .py-8 { padding-top: 2rem; padding-bottom: 2rem; }
    .text-center { text-align: center; }
    .mb-8 { margin-bottom: 2rem; }
    .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
    .font-bold { font-weight: 700; }
    .text-white { color: #ffffff; }
    .mb-4 { margin-bottom: 1rem; }
    .text-white\\/80 { color: rgba(255, 255, 255, 0.8); }
    .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
    .grid { display: grid; }
    .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    .md\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .lg\\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .lg\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .gap-6 { gap: 1.5rem; }
    .gap-8 { gap: 2rem; }
    .bg-white\\/10 { background-color: rgba(255, 255, 255, 0.1); }
    .backdrop-blur-md { backdrop-filter: blur(12px); }
    .rounded-xl { border-radius: 0.75rem; }
    .p-6 { padding: 1.5rem; }
    .border { border-width: 1px; }
    .border-white\\/20 { border-color: rgba(255, 255, 255, 0.2); }
    .hover\\:bg-white\\/20:hover { background-color: rgba(255, 255, 255, 0.2); }
    .transition-all { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .duration-300 { transition-duration: 300ms; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-between { justify-content: space-between; }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .font-medium { font-weight: 500; }
    .text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
    .mt-2 { margin-top: 0.5rem; }
    .text-green-400 { color: #4ade80; }
    .mt-1 { margin-top: 0.25rem; }
    .p-3 { padding: 0.75rem; }
    .rounded-lg { border-radius: 0.5rem; }
    .text-white { color: #ffffff; }
    .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
    .font-semibold { font-weight: 600; }
    .space-y-6 > * + * { margin-top: 1.5rem; }
    .space-y-2 > * + * { margin-top: 0.5rem; }
    .space-y-3 > * + * { margin-top: 0.75rem; }
    .space-y-4 > * + * { margin-top: 1rem; }
    .w-full { width: 100%; }
    .justify-start { justify-content: flex-start; }
    .mr-3 { margin-right: 0.75rem; }
    .flex-shrink-0 { flex-shrink: 0; }
    .mt-1 { margin-top: 0.25rem; }
    .flex-1 { flex: 1 1 0%; }
    .min-w-0 { min-width: 0px; }
    .text-xs { font-size: 0.75rem; line-height: 1rem; }
    .text-white\\/60 { color: rgba(255, 255, 255, 0.6); }
    .h-2 { height: 0.5rem; }
    .rounded-full { border-radius: 9999px; }
    .lg\\:col-span-2 { grid-column: span 2 / span 2; }
    .space-x-3 > * + * { margin-left: 0.75rem; }
    .space-x-4 > * + * { margin-left: 1rem; }
    .h-16 { height: 4rem; }
    .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
    .font-bold { font-weight: 700; }
    .text-white\\/80 { color: rgba(255, 255, 255, 0.8); }
    .hover\\:text-white:hover { color: #ffffff; }
    .transition-colors { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .bg-white\\/20 { background-color: rgba(255, 255, 255, 0.2); }
    .hover\\:bg-white\\/30:hover { background-color: rgba(255, 255, 255, 0.3); }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
    .rounded-lg { border-radius: 0.5rem; }
  `],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ transform: 'translateY(20px)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInUp', [
      transition(':enter', [
        style({ transform: 'translateY(20px)', opacity: 0 }),
        animate('0.5s ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-20px)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ transform: 'translateX(20px)', opacity: 0 }),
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
export class StudentDashboardComponent implements OnInit {
  particles: Array<{left: number, top: number}> = [];

  stats = [
    { title: 'Documents Uploaded', value: 8, icon: 'description', color: 'text-blue-500', bgColor: 'bg-blue-50', change: '+2' },
    { title: 'Publications', value: 3, icon: 'article', color: 'text-green-500', bgColor: 'bg-green-50', change: '+1' },
    { title: 'Conferences', value: 2, icon: 'event', color: 'text-purple-500', bgColor: 'bg-purple-50', change: '+1' },
    { title: 'Training Hours', value: 120, icon: 'schedule', color: 'text-orange-500', bgColor: 'bg-orange-50', change: '+15' }
  ];

  progressItems = [
    { title: 'Document Submission', percentage: 80, completed: 8, total: 10 },
    { title: 'Publications', percentage: 60, completed: 3, total: 5 },
    { title: 'Conferences', percentage: 100, completed: 2, total: 2 },
    { title: 'Training Hours', percentage: 100, completed: 120, total: 100 }
  ];

  quickActions = [
    { title: 'Upload Documents', icon: 'upload', color: 'primary', route: '/student/documents' },
    { title: 'Add Publication', icon: 'add', color: 'accent', route: '/student/publications' },
    { title: 'Register Conference', icon: 'event', color: 'primary', route: '/student/conferences' },
    { title: 'Request Defense', icon: 'school', color: 'warn', route: '/student/defense-request' }
  ];

  recentActivity = [
    { description: 'Document "Diploma" verified', time: '2 hours ago', icon: 'check_circle', iconColor: 'text-green-500' },
    { description: 'Publication "AI Research" submitted', time: '1 day ago', icon: 'article', iconColor: 'text-blue-500' },
    { description: 'Conference "ICML 2024" registered', time: '3 days ago', icon: 'event', iconColor: 'text-purple-500' },
    { description: 'Training hours updated', time: '1 week ago', icon: 'schedule', iconColor: 'text-orange-500' }
  ];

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

  navigateTo(route: string) {
    // Navigation logic will be implemented with Router
    console.log('Navigate to:', route);
  }
}
