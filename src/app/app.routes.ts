import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { HomeComponent } from './pages/home/home.component';
import { SignInComponent } from './pages/auth/sign-in/sign-in.component';
import { SignUpComponent } from './pages/auth/sign-up/sign-up.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { JobsComponent } from './pages/jobs/jobs.component';
import { InstantDashboard } from './pages/instant-dashboard/instant-dashboard';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', component: HomeComponent },
            { path: 'login', component: SignInComponent },
            { path: 'signup', component: SignUpComponent },
            { path: 'profile', component: ProfileComponent },
            { path: 'jobs', component: JobsComponent },
  { path: 'instant-dashboard', component: InstantDashboard }        ]
    }
];
