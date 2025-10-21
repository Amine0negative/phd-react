import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'student',
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/student-dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/student-profile/student-profile.component').then(m => m.StudentProfileComponent)
      },
      {
        path: 'documents',
        loadComponent: () => import('./pages/document-management/document-management.component').then(m => m.DocumentManagementComponent)
      },
      {
        path: 'publications',
        loadComponent: () => import('./pages/publications/publications.component').then(m => m.PublicationsComponent)
      },
      {
        path: 'conferences',
        loadComponent: () => import('./pages/conferences/conferences.component').then(m => m.ConferencesComponent)
      },
      {
        path: 'training-hours',
        loadComponent: () => import('./pages/training-hours/training-hours.component').then(m => m.TrainingHoursComponent)
      },
      {
        path: 'defense-request',
        loadComponent: () => import('./pages/defense-request/defense-request.component').then(m => m.DefenseRequestComponent)
      },
      {
        path: 're-registration',
        loadComponent: () => import('./pages/re-registration/re-registration.component').then(m => m.ReRegistrationComponent)
      },
      {
        path: 'history',
        loadComponent: () => import('./pages/history/history.component').then(m => m.HistoryComponent)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./pages/notifications/notifications.component').then(m => m.NotificationsComponent)
      }
    ]
  },
  {
    path: 'admin',
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'reports',
        loadComponent: () => import('./pages/admin-reports/admin-reports.component').then(m => m.AdminReportsComponent)
      },
      {
        path: 'campaigns',
        loadComponent: () => import('./pages/admin-campaigns/admin-campaigns.component').then(m => m.AdminCampaignsComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./pages/admin-users/admin-users.component').then(m => m.AdminUsersComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('./pages/admin-settings/admin-settings.component').then(m => m.AdminSettingsComponent)
      }
    ]
  },
  {
    path: 'director',
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/director-dashboard/director-dashboard.component').then(m => m.DirectorDashboardComponent)
      },
      {
        path: 'review',
        loadComponent: () => import('./pages/director-review/director-review.component').then(m => m.DirectorReviewComponent)
      }
    ]
  }
];
