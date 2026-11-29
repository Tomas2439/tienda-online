import { Routes } from '@angular/router';
import { ListadoProductos } from './listado-productos/listado-productos';
import { FormularioProducto } from './formulario-producto/formulario-producto';
import { PaginaError } from './pagina-error/pagina-error';
import { Login } from './login/login';
import { authGuard } from './guards/auth-guard'; // Ajustá el nombre si el CLI lo creó distinto

export const routes: Routes = [
    { path: '', component: ListadoProductos },
    { path: 'listado', component: ListadoProductos },
    { path: 'login', component: Login },
    { path: 'agregar', component: FormularioProducto, canActivate: [authGuard] },
    { path: 'editar/:id', component: FormularioProducto, canActivate: [authGuard] },
    { path: '**', component: PaginaError }
];