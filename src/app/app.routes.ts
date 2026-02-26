import { Routes } from '@angular/router';
import { About } from './about/about';
import { Login } from './login/login';
import { Home } from './home/home';
import { Product } from './product/product';
import { Nopage } from './nopage/nopage';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
    {path:"about",component:About},
    {path:"login",component:Login},
    {path:"register",component:RegisterComponent},
    {path:"home",component:Home},
    {path:"product",component:Product},
    {path:"",component:Home},
    {path:"**",component:Nopage}
];
