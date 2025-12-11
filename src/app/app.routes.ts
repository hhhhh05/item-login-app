import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Navbar } from './pages/navbar/navbar';
import { Register } from './pages/register/register';
import { Index } from './item/index';
import { Show } from './item/show/show';
import { Create } from './item/create/create';
import { Edit } from './item/edit/edit';

export const routes: Routes = [
  { path: "login",component:Login },
  { path: "nav",component:Navbar },
  { path: "register",component:Register },
  { path: "items",component:Index },
  { path: "items/create",component:Create },
  { path: "items/:itemId",component:Show },
  { path: "items/:itemId/edit",component: Edit },


];
