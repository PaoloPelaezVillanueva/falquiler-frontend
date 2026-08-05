import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GastoService } from '../../core/services/gasto';
import { Gasto } from '../../models/gasto';

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gastos.html',
  styleUrl: './gastos.css'
})
export class Gastos implements OnInit {
  gastos: Gasto[] = [];
  mensaje = '';
  error = '';
  guardando = false;
  gasto: Gasto = this.nuevo();

  constructor(private service: GastoService) {}

  ngOnInit(): void {
    this.listar();
  }

  nuevo(): Gasto {
    const ahora = new Date();
    const fechaLocal = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return { responsable: '', categoria: '', descripcion: '', monto: 0, fecha: fechaLocal };
  }

  listar(): void {
    this.service.listar().subscribe({
      next: data => this.gastos = data,
      error: () => this.error = 'No se pudieron cargar los gastos.'
    });
  }

  guardar(): void {
    this.mensaje = '';
    this.error = '';
    if (!this.gasto.responsable || !this.gasto.categoria || !this.gasto.descripcion || !this.gasto.monto || !this.gasto.fecha) {
      this.error = 'Completa todos los datos del gasto.';
      return;
    }

    const esEdicion = Boolean(this.gasto.id);
    this.guardando = true;
    const operacion = esEdicion
      ? this.service.actualizar(this.gasto.id!, this.gasto)
      : this.service.guardar(this.gasto);
    operacion.subscribe({
      next: () => {
        this.mensaje = esEdicion ? 'Gasto actualizado correctamente.' : 'Gasto guardado correctamente.';
        this.gasto = this.nuevo();
        this.guardando = false;
        this.listar();
      },
      error: () => {
        this.error = esEdicion
          ? 'No se pudo actualizar el gasto. Inténtalo nuevamente.'
          : 'No se pudo guardar el gasto. Inténtalo nuevamente.';
        this.guardando = false;
      }
    });
  }

  editar(gasto: Gasto): void {
    this.gasto = { ...gasto };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(gasto: Gasto): void {
    if (gasto.id && confirm(`¿Eliminar el gasto "${gasto.descripcion}"?`)) {
      this.mensaje = '';
      this.error = '';
      this.service.eliminar(gasto.id).subscribe({
        next: () => {
          this.gastos = this.gastos.filter(item => item.id !== gasto.id);
          this.mensaje = 'Gasto eliminado correctamente.';
        },
        error: () => this.error = 'No se pudo eliminar el gasto. Inténtalo nuevamente.'
      });
    }
  }
}
