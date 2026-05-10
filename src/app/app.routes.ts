import { Routes } from '@angular/router';
import { ProductsParent } from './components/products-parent/products-parent';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { GalleryComponent } from './gallery/gallery.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { EditProductComponent } from './components/edit-product/edit-product.component';
import { LoginComponent } from './components/Auth/login/login.component';
import { RegisterComponent } from './components/Auth/register/register.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'products', component: ProductsParent },
  { path: 'add',
    component:AddProductComponent
  },
  { path: 'edit/:id',
    component:EditProductComponent
  },
  { path: 'gallery', component: GalleryComponent },

  { path: '**', component: NotFoundComponent }
];
