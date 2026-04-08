import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { TenantDashboardComponent } from './pages/dashboard/dashboard.component';
import { OwnerDashboardComponent } from './pages/owner/dashboard/dashboard.component';
import { RequestsComponent } from './pages/requests/requests.component';
import { MessagesComponent } from './pages/messages/messages.component';
import { LandingComponent } from './pages/landing/landing.component';

import { SendMessageComponent } from './pages/tenant/home/send-message/send-message.component';
import { MyPropertiesComponent } from './pages/owner/my-properties/my-properties.component';
import { PropertiesComponent } from './pages/owner/properties/properties.component';




export const routes: Routes = [
  { path: '', component: LandingComponent },   // Landing page opens first
  // { path: '**', redirectTo: '' } ,
  { path: 'landing', component: LandingComponent },

  {
path: 'owner/my-properties',
component: MyPropertiesComponent
},
   {
    path: 'owner/add-property',
    component: PropertiesComponent
  },

    
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'tenant-dashboard', component: TenantDashboardComponent },
  //{ path: 'owner/dashboard', component: DashboardComponent },
  { path: 'requests', component: RequestsComponent },
  { path: 'messages', component: MessagesComponent },
  { path: 'send-message', component: SendMessageComponent },
  
  {
  path: 'owner/dashboard',
  loadComponent: () => import('./pages/owner/dashboard/dashboard.component')
    .then(m => m.OwnerDashboardComponent)
},
{
  path: 'owner/messages',
  loadComponent: () => import('./pages/owner/messages/messages.component')
    .then(m => m.MessagesComponent)
},
{
  path: 'owner/requests',
  loadComponent: () => import('./pages/owner/requests/requests.component')
    .then(m => m.RequestsComponent)
},



];

// file touched to refresh TypeScript server resolution
