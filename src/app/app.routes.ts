import { Routes } from '@angular/router';
import { HelloWorld } from './hello-world/hello-world';
import { Friend } from './friend/friend';
import { Profile } from './profile/profile';
import { Status } from './status/status';

export const routes: Routes = [
  { path: '', redirectTo: 'hello-world', pathMatch: 'full' },
  { path: 'hello-world', component: HelloWorld },
  { path: 'friend', component: Friend },
  { path: 'profile', component: Profile },
  { path: 'status', component: Status },
];
