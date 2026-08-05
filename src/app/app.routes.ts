import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Clientes } from './pages/clientes/clientes';
import { Alquileres } from './pages/alquileres/alquileres';
import { Gastos } from './pages/gastos/gastos';
import { Recibos } from './pages/recibos/recibos';
import { RecibosServicio } from './pages/recibos-servicio/recibos-servicio';



export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard
   },
  {
    path: 'clientes',
    component: Clientes
  },
  {
    path: 'alquileres',
    component: Alquileres
  },
  {
    path: 'gastos',
    component: Gastos
  },
   {
    path: 'recibos',
   component: Recibos
  },
  {
    path: 'recibos-servicio',
    component: RecibosServicio
  }


];
