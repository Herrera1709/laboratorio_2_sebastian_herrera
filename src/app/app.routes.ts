import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProductoListComponent } from './pages/productos/producto-list.component';
import { ProductoFormComponent } from './pages/productos/producto-form.component';
import { CategoriaListComponent } from './pages/categorias/categoria-list.component';
import { CategoriaFormComponent } from './pages/categorias/categoria-form.component';
import { UsuarioListComponent } from './pages/usuarios/usuario-list.component';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'productos', component: ProductoListComponent, canActivate: [authGuard] },
  { path: 'productos/nuevo', component: ProductoFormComponent, canActivate: [adminGuard] },
  { path: 'productos/editar/:id', component: ProductoFormComponent, canActivate: [adminGuard] },

  { path: 'categorias', component: CategoriaListComponent, canActivate: [authGuard] },
  { path: 'categorias/nuevo', component: CategoriaFormComponent, canActivate: [adminGuard] },
  { path: 'categorias/editar/:id', component: CategoriaFormComponent, canActivate: [adminGuard] },

  { path: 'usuarios', component: UsuarioListComponent, canActivate: [adminGuard] },

  { path: '**', redirectTo: 'login' }
];
