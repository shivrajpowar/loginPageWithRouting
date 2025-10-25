import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SettingComponent } from './pages/setting/setting.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { GreetingsComponent } from './pages/greetings/greetings.component';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'Home_page',
        pathMatch: 'full'
    },
    {
        path:"Home_page",
        component:HomeComponent
    },
    {
        path: "login",
        component: LoginComponent
    },
    {
        path: '',
        component: LayoutComponent,
        canActivate:[authGuard],
        children: [
            {
                path: 'home', component: HomeComponent,   
            },
            {
                path: 'about',  component: AboutComponent
            },
            {
                path: 'dashboard',
                component: DashboardComponent,
                children: [
                    {
                        path: 'setting', component: SettingComponent
                    },
                    {
                        path: 'profile', component: ProfileComponent
                    }

                ]
            },
            {
                path: 'greetings/:name', component: GreetingsComponent 
            }

        ]
    }



];
