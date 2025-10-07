import { Routes } from '@angular/router';
import { Register } from './Register/Register';
import { PageNotFound } from './page-not-found/page-not-found';
import { ProductDetail } from './product-detail/product-detail';
import { ProductComment } from './product-comment/product-comment';
import { ProductProperty } from './product-property/product-property';

export const routes: Routes = [
    // { path: '', redirectTo: "/", pathMatch: "full" },
    { path: "register", component: Register },
    {
        path: 'product/:id', component: ProductDetail,
        children: [
            { path: 'comments', component: ProductComment },
            { path: 'properties', component: ProductProperty }
        ]
    },
    // { path: '**', component: PageNotFound }
];