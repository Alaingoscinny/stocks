import { Routes, RouterModule } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard';
import { Manage } from './components/manage/manage';


export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'manage', component: Manage },
    { path: '**', redirectTo: '' }
];


