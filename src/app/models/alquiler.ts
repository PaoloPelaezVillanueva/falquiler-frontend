export interface Alquiler {
  id?: number;

  piso: string;

  montoMensual: number;

  estado: string;

  cliente: {
    id: number;
    nombre?: string;
  };
}
