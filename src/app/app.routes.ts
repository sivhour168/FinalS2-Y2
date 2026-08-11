import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Product } from './product/product';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'product/:id', component: Product }
];
