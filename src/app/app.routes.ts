import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Clientes } from './pages/clientes/clientes';
import { Alquileres } from './pages/alquileres/alquileres';
import { Gastos } from './pages/gastos/gastos';
import { Recibos } from './pages/recibos/recibos';
import { RecibosServicio } from './pages/recibos-servicio/recibos-servicio';
import { authGuard } from './core/guards/auth.guard';



export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
   },
  {
    path: 'clientes',
    component: Clientes,
    canActivate: [authGuard]
  },
  {
    path: 'alquileres',
    component: Alquileres,
    canActivate: [authGuard]
  },
  {
    path: 'gastos',
    component: Gastos,
    canActivate: [authGuard]
  },
  {
    path: 'recibos',
    component: Recibos,
    canActivate: [authGuard]
  },
  {
    path: 'recibos-servicio',
    component: RecibosServicio,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }


];
