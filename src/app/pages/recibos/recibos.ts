import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReciboClienteService } from '../../core/services/recibo-cliente';
import { ClienteService } from '../../core/services/cliente';
import { ReciboCliente } from '../../models/recibo-cliente';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-recibos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recibos.html',
  styleUrl: './recibos.css'
})
export class Recibos implements OnInit {
  recibos: ReciboCliente[] = [];
  clientes: Cliente[] = [];
  reciboSeleccionado?: ReciboCliente;
  mensaje = '';
  error = '';
  busqueda = '';
  guardando = false;
  recibo: ReciboCliente = this.nuevo();

  constructor(
    private service: ReciboClienteService,
    private clientesService: ClienteService
  ) {}

  ngOnInit(): void {
    this.clientesService.listar().subscribe({
      next: clientes => {
        this.clientes = clientes;
        this.listar();
      },
      error: () => {
        this.error = 'No se pudo cargar la lista de inquilinos.';
        this.listar();
      }
    });
  }

  nuevo(): ReciboCliente {
    return {
      numeroRecibo: '',
      periodo: new Date().toISOString().slice(0, 7),
      monto: 0,
      concepto: 'Alquiler mensual',
      estado: 'Pagado',
      cliente: { id: 0 }
    };
  }

  listar(): void {
    this.service.listar().subscribe(recibos => {
      this.recibos = recibos.map(recibo => this.completarCliente(recibo));
    });
  }

  get visibles(): ReciboCliente[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.recibos.filter(recibo =>
      `${recibo.cliente.nombre || ''} ${recibo.cliente.telefono || ''} ${recibo.numeroRecibo} ${recibo.concepto} ${recibo.periodo || ''}`
        .toLowerCase()
        .includes(texto)
    );
  }

  guardar(): void {
    this.mensaje = '';
    this.error = '';

    if (!this.recibo.cliente.id || !this.recibo.periodo || !this.recibo.monto) {
      this.error = 'Selecciona cliente, mes y monto.';
      return;
    }

    const clienteSeleccionado = this.clientes.find(cliente => cliente.id === this.recibo.cliente.id);
    if (!clienteSeleccionado) {
      this.error = 'No se pudo reconocer al inquilino. Selecciónalo nuevamente.';
      return;
    }

    this.guardando = true;
    this.service.guardar(this.recibo).subscribe({
      next: recibo => {
        const reciboCompleto: ReciboCliente = {
          ...recibo,
          cliente: {
            ...recibo.cliente,
            ...clienteSeleccionado,
            id: clienteSeleccionado.id!
          }
        };
        this.recibos = [reciboCompleto, ...this.recibos];
        this.mensaje = `✓ Pago guardado. Recibo ${recibo.numeroRecibo} generado.`;
        this.recibo = this.nuevo();
        this.guardando = false;
        this.verRecibo(reciboCompleto);
        setTimeout(() => this.mensaje = '', 5000);
      },
      error: () => {
        this.error = 'No se pudo registrar el pago. Revisa los datos e inténtalo nuevamente.';
        this.guardando = false;
      }
    });
  }

  eliminar(recibo: ReciboCliente): void {
    if (recibo.id && confirm(`¿Eliminar el recibo ${recibo.numeroRecibo}?`)) {
      this.service.eliminar(recibo.id).subscribe(() => this.listar());
    }
  }

  verRecibo(recibo: ReciboCliente): void {
    this.reciboSeleccionado = recibo;
  }

  cerrarRecibo(): void {
    this.reciboSeleccionado = undefined;
  }

  periodoLegible(periodo?: string): string {
    if (!periodo) return 'Sin periodo';
    const [anio, mes] = periodo.split('-').map(Number);
    if (!anio || !mes) return periodo;
    const texto = new Intl.DateTimeFormat('es-PE', { month: 'long', year: 'numeric' })
      .format(new Date(anio, mes - 1, 1));
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  fechaLegible(fecha?: string): string {
    if (!fecha) return 'Fecha no registrada';
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit', month: 'long', year: 'numeric'
    }).format(new Date(`${fecha}T12:00:00`));
  }

  montoLegible(monto: number): string {
    return new Intl.NumberFormat('es-PE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(monto || 0);
  }

  imprimir(recibo: ReciboCliente): void {
    const ventana = window.open('', '_blank', 'width=820,height=900');
    if (!ventana) {
      this.error = 'El navegador bloqueó la ventana del recibo. Permite las ventanas emergentes e inténtalo nuevamente.';
      return;
    }

    const nombre = this.escapar(recibo.cliente.nombre || 'Nombre no disponible');
    const telefono = this.escapar(recibo.cliente.telefono || 'No registrado');
    const codigo = this.escapar(recibo.numeroRecibo || 'Pendiente');
    const periodo = this.escapar(this.periodoLegible(recibo.periodo));
    const fecha = this.escapar(this.fechaLegible(recibo.fecha));
    const estado = this.escapar(recibo.estado || 'Pagado');
    const concepto = this.escapar(recibo.concepto || 'Alquiler mensual');

    ventana.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Recibo ${codigo}</title>
      <style>
        *{box-sizing:border-box}body{margin:0;background:#eef3f8;color:#072146;font-family:Arial,sans-serif}.sheet{width:720px;max-width:calc(100% - 32px);margin:32px auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 18px 45px rgba(7,33,70,.14)}.top{height:12px;background:linear-gradient(90deg,#004481,#006ec1,#00a9e0)}.content{padding:42px 48px}.header{display:flex;justify-content:space-between;gap:24px;align-items:flex-start}.brand{display:flex;gap:14px;align-items:center}.mark{width:48px;height:48px;border-radius:14px;background:#004481;color:#fff;display:grid;place-items:center;font-size:23px;font-weight:800}.brand h1{font-size:20px;margin:0 0 4px}.muted{color:#6b7b91}.brand p,.code p{margin:0;font-size:13px}.code{text-align:right}.code strong{display:block;font-size:17px;margin-top:5px}.paid{display:inline-block;margin-top:10px;padding:6px 12px;border-radius:99px;background:#e0f3eb;color:#216c54;font-size:12px;font-weight:700}.amount{margin:34px 0;padding:25px;border-radius:16px;background:linear-gradient(135deg,#edf7fc,#f7fbfd);border:1px solid #dcebf3;text-align:center}.amount small{display:block;color:#66768b;margin-bottom:7px}.amount strong{font-size:38px;color:#004481}.details{display:grid;grid-template-columns:1fr 1fr;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden}.item{padding:17px 20px;border-bottom:1px solid #e8edf3}.item:nth-child(odd){border-right:1px solid #e8edf3}.item:nth-last-child(-n+2){border-bottom:0}.item span{display:block;color:#718096;font-size:12px;margin-bottom:6px}.item strong{font-size:15px}.note{margin:28px 0 42px;padding:15px 18px;border-left:4px solid #00a9e0;background:#f5fafc;color:#53657b;font-size:13px;line-height:1.55}.footer{display:flex;justify-content:space-between;align-items:end;gap:24px}.signature{width:210px;border-top:1px solid #8a98aa;padding-top:8px;text-align:center;font-size:12px;color:#718096}.verified{text-align:right;font-size:12px;color:#718096}.actions{display:flex;justify-content:center;gap:12px;margin:0 auto 30px}.actions button{border:0;border-radius:10px;padding:13px 20px;font-size:15px;font-weight:700;cursor:pointer}.print{background:#004481;color:white}.close{background:#dfe8f1;color:#30445c}@media(max-width:600px){.content{padding:28px 22px}.header,.footer{flex-direction:column}.code{text-align:left}.details{grid-template-columns:1fr}.item:nth-child(odd){border-right:0}.item:nth-last-child(2){border-bottom:1px solid #e8edf3}.amount strong{font-size:31px}}@media print{body{background:#fff}.sheet{width:100%;max-width:none;margin:0;box-shadow:none;border-radius:0}.actions{display:none}.content{padding:28px 34px}@page{size:A4;margin:12mm}}
      </style></head><body><article class="sheet"><div class="top"></div><div class="content"><header class="header"><div class="brand"><div class="mark">MA</div><div><h1>Mis Alquileres</h1><p class="muted">Recibo electrónico de alquiler</p></div></div><div class="code"><p class="muted">N.º DE RECIBO</p><strong>${codigo}</strong><span class="paid">${estado}</span></div></header><section class="amount"><small>Monto recibido</small><strong>S/ ${this.montoLegible(recibo.monto)}</strong></section><section class="details"><div class="item"><span>Recibí de</span><strong>${nombre}</strong></div><div class="item"><span>Teléfono</span><strong>${telefono}</strong></div><div class="item"><span>Mes pagado</span><strong>${periodo}</strong></div><div class="item"><span>Fecha de pago</span><strong>${fecha}</strong></div><div class="item"><span>Concepto</span><strong>${concepto}</strong></div><div class="item"><span>Estado</span><strong>${estado}</strong></div></section><p class="note">Este recibo confirma el pago correspondiente al periodo indicado. Consérvalo como constancia.</p><footer class="footer"><div class="signature">Firma de la responsable</div><div class="verified">Documento generado por<br><strong>Mis Alquileres</strong></div></footer></div></article><div class="actions"><button class="close" onclick="window.close()">Cerrar</button><button class="print" onclick="window.print()">Imprimir o guardar PDF</button></div></body></html>`);
    const firma = ventana.document.querySelector('.signature');
    if (firma) {
      firma.className = 'owner-stamp';
      firma.innerHTML = '<span class="stamp-flower">✿</span><strong class="stamp-owner">MARÍA FLOR<br>MONTENEGRO<br>SANTA CRUZ</strong><small>RESPONSABLE</small><span class="stamp-brand">MIS ALQUILERES</span>';
    }
    ventana.document.head.insertAdjacentHTML('beforeend', `<style>
      .owner-stamp{position:relative;width:126px;height:126px;flex:0 0 126px;display:flex;align-items:center;justify-content:center;flex-direction:column;border:3px double #006ec1;border-radius:50%;color:#004481;background:radial-gradient(circle,#fff 54%,#edf8fc 55%);box-shadow:inset 0 0 0 5px #fff,inset 0 0 0 6px #86d1ec;transform:rotate(-4deg);letter-spacing:.04em}.owner-stamp:before,.owner-stamp:after{content:'•';position:absolute;top:51px;color:#00a9e0;font-size:18px}.owner-stamp:before{left:10px}.owner-stamp:after{right:10px}.stamp-flower{color:#00a9e0;font-size:17px;line-height:1}.owner-stamp .stamp-owner{margin:2px 0;font-size:10px;line-height:1.15;text-align:center;letter-spacing:.02em}.owner-stamp small,.stamp-brand{font-size:8px;font-weight:800;line-height:1.3}.stamp-brand{margin-top:3px;color:#0077b7}
    </style>`);
    ventana.document.close();
  }

  private escapar(valor: string): string {
    return valor.replace(/[&<>'"]/g, caracter => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[caracter] || caracter);
  }

  private completarCliente(recibo: ReciboCliente): ReciboCliente {
    const cliente = this.clientes.find(item => item.id === recibo.cliente.id);
    return cliente
      ? {
          ...recibo,
          cliente: {
            ...recibo.cliente,
            ...cliente,
            id: cliente.id!
          }
        }
      : recibo;
  }
}
