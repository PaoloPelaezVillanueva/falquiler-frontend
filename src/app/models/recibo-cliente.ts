export interface ReciboCliente {

  id?: number;

  numeroRecibo: string;

  fecha?: string;

  monto: number;

  concepto: string;

  periodo?: string;

  estado?: string;

  cliente: {
    id:number;
    nombre?: string;
    telefono?: string;
  };

}
