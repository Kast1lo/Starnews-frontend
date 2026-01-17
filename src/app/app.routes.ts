import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { Main } from './pages/main/main/main';
import { Profile } from './pages/main/profile/profile';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'/main-page',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'main-page',
        component: Main
    },
    {
        path:'profile',
        component: Profile,
        canActivate: [authGuard]
    }
];
