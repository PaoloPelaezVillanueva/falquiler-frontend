import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ClienteService } from '../../core/services/cliente';
import { AlquilerService } from '../../core/services/alquiler';
import { GastoService } from '../../core/services/gasto';
import { ReciboClienteService } from '../../core/services/recibo-cliente';
import { ReciboCliente } from '../../models/recibo-cliente';

@Component({selector:'app-dashboard',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./dashboard.html',styleUrls:['./dashboard.css','./dashboard-robot.css']})
export class Dashboard implements OnInit {
  hoy = new Date(); clientes=0; alquileresActivos=0; pagosHoy=0; recaudadoMes=0; pendientes=0; gastosMes=0; gastosOtrosMeses=0; ultimosPagos:ReciboCliente[]=[];
  readonly periodoActual = new Date().toISOString().slice(0,7);
  constructor(private clientesService:ClienteService,private alquileresService:AlquilerService,private gastosService:GastoService,private recibosService:ReciboClienteService){}
  ngOnInit(){forkJoin({clientes:this.clientesService.listar(),alquileres:this.alquileresService.listar(),gastos:this.gastosService.listar(),recibos:this.recibosService.listar()}).subscribe(({clientes,alquileres,gastos,recibos})=>{const hoyTexto=this.hoy.toISOString().slice(0,10);const pagosMes=recibos.filter(r=>r.periodo===this.periodoActual);const gastosDelMes=gastos.filter(g=>g.fecha?.startsWith(this.periodoActual));this.clientes=clientes.length;this.alquileresActivos=alquileres.filter(a=>a.estado==='Activo').length;this.pagosHoy=recibos.filter(r=>r.fecha===hoyTexto).length;this.recaudadoMes=pagosMes.reduce((s,r)=>s+(r.monto||0),0);this.gastosMes=gastosDelMes.reduce((s,g)=>s+(g.monto||0),0);this.gastosOtrosMeses=gastos.filter(g=>!g.fecha?.startsWith(this.periodoActual)).reduce((s,g)=>s+(g.monto||0),0);const clientesQuePagaron=new Set(pagosMes.map(r=>r.cliente.id));this.pendientes=alquileres.filter(a=>a.estado==='Activo'&&!clientesQuePagaron.has(a.cliente.id)).length;this.ultimosPagos=[...recibos].sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).slice(0,5);});}
  get saludo(){const h=this.hoy.getHours();return h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches';}
  get fechaLarga(){return new Intl.DateTimeFormat('es-PE',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(this.hoy);}
  get mesActual(){const texto=new Intl.DateTimeFormat('es-PE',{month:'long',year:'numeric'}).format(this.hoy);return texto.charAt(0).toUpperCase()+texto.slice(1);}
  get balance(){return this.recaudadoMes-this.gastosMes;}
}
