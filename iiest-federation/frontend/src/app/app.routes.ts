import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { TaskListComponent } from './components/task-list/task-list';
import { TaskFormComponent } from './components/task-form/task-form';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
    { path: '', component: TaskListComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'tasks/new', component: TaskFormComponent, canActivate: [AuthGuard] },
    { path: 'tasks/edit/:id', component: TaskFormComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: '' }
];
