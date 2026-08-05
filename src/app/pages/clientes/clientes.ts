import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../core/services/cliente';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { finalize, timeout } from 'rxjs';
@Component({ selector: 'app-clientes', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './clientes.html', styleUrl: './clientes.css' })
export class Clientes implements OnInit {
  clientes: Cliente[] = []; mensaje = ''; error = ''; guardando = false; cliente: Cliente = this.nuevo();
  constructor(private servicio: ClienteService) {}
  ngOnInit(): void { this.listar(); }
  nuevo(): Cliente { return { nombre: '', telefono: '' }; }
  listar(): void {
    this.servicio.listar().pipe(timeout(12000)).subscribe({
      next: data => this.clientes = data,
      error: () => this.error = 'No se pudo cargar la lista de personas. Comprueba que el servidor esté encendido.'
    });
  }

  guardar(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.cliente.nombre?.trim() || !this.cliente.telefono?.trim()) {
      this.error = 'Completa el nombre y el teléfono.';
      return;
    }

    this.guardando = true;
    const esEdicion = !!this.cliente.id;
    const peticion = esEdicion
      ? this.servicio.actualizar(this.cliente.id!, this.cliente)
      : this.servicio.guardar(this.cliente);

    peticion.pipe(
      timeout(12000),
      finalize(() => this.guardando = false)
    ).subscribe({
      next: () => {
        this.mensaje = esEdicion
          ? '✓ Persona actualizada correctamente.'
          : '✓ Persona guardada correctamente.';
        this.cliente = this.nuevo();
        this.listar();
        setTimeout(() => this.mensaje = '', 5000);
      },
      error: (respuesta) => {
        this.error = respuesta?.name === 'TimeoutError'
          ? 'El servidor tardó demasiado en responder. El formulario ya está desbloqueado; actualiza la lista antes de volver a guardar.'
          : respuesta?.error?.mensaje || 'No se pudo guardar la persona. Revisa los datos e inténtalo nuevamente.';
      }
    });
  }
  editar(c: Cliente): void { this.cliente = { ...c }; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  eliminar(c: Cliente): void { if (c.id && confirm(`¿Eliminar a ${c.nombre}?`)) this.servicio.eliminar(c.id).subscribe({ next: () => { this.mensaje = 'Persona eliminada.'; this.listar(); }, error: () => this.error = 'No se puede eliminar si tiene alquileres o pagos.' }); }
}
