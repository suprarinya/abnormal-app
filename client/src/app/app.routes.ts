import { Routes } from '@angular/router';
import { ShellComponent } from './shared/components/layout/shell/shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RegisterComponent } from './pages/register/register.component';
import { HistoryComponent } from './pages/history/history.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
    {
        path: '',
        component: ShellComponent,
        children: [
          { path: '', pathMatch: 'full', component: DashboardComponent },
          { path: 'register', component: RegisterComponent },
          { path: 'history', component: HistoryComponent },
          { path: 'settings', component: SettingsComponent },
        ]
      }
];
