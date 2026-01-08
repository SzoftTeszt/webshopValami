import { Routes } from '@angular/router';
import { Products } from './features/products/products';
import { Login } from './features/login/login';
import { Users } from './features/users/users';

export const routes: Routes = [
    {path:'', component:Products},
    {path:'login', component:Login},
    {path:'users', component:Users},
];
