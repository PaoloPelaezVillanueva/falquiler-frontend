import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlquilerService } from '../../core/services/alquiler';
import { ClienteService } from '../../core/services/cliente';
import { Alquiler } from '../../models/alquiler';
import { Cliente } from '../../models/cliente';

@Component({ selector: 'app-alquileres', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './alquileres.html', styleUrl: './alquileres.css' })
export class Alquileres implements OnInit {
  alquileres: Alquiler[] = []; clientes: Cliente[] = []; mensaje = ''; error = ''; guardando = false;
  alquiler: Alquiler = this.nuevo();
  constructor(private service: AlquilerService, private clienteService: ClienteService) {}
  ngOnInit(): void { this.listar(); this.clienteService.listar().subscribe(data => this.clientes = data); }
  nuevo(): Alquiler { return { piso: '', montoMensual: 0, estado: 'Activo', cliente: { id: 0 } }; }
  listar(): void { this.service.listar().subscribe({ next: data => this.alquileres = data, error: () => this.error = 'No se pudo cargar los alquileres.' }); }
  guardar(): void { this.mensaje = ''; this.error = ''; if (!this.alquiler.piso || !this.alquiler.montoMensual || !this.alquiler.cliente.id) { this.error = 'Completa habitación, monto y persona.'; return; } this.guardando = true; this.service.guardar(this.alquiler).subscribe({ next: () => { this.mensaje = this.alquiler.id ? '✓ Alquiler actualizado.' : '✓ Alquiler guardado correctamente.'; this.alquiler = this.nuevo(); this.listar(); this.guardando = false; setTimeout(() => this.mensaje = '', 5000); }, error: () => { this.error = 'No se pudo guardar el alquiler. Revisa los datos e inténtalo nuevamente.'; this.guardando = false; } }); }
  editar(item: Alquiler): void { this.alquiler = { ...item, cliente: { id: item.cliente.id } }; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  eliminar(item: Alquiler): void { if (item.id && confirm(`¿Eliminar el alquiler de ${item.piso}?`)) { this.mensaje = ''; this.error = ''; this.service.eliminar(item.id).subscribe({ next: () => { this.mensaje = 'Alquiler eliminado correctamente.'; this.listar(); }, error: () => this.error = 'No se pudo eliminar el alquiler. Inténtalo nuevamente.' }); } }
}
