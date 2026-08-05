import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ReciboCliente } from '../../models/recibo-cliente';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReciboClienteService {


  private url = `${environment.apiUrl}/recibos`;


  constructor(private http: HttpClient) { }



  listar(): Observable<ReciboCliente[]> {

    return this.http.get<ReciboCliente[]>(this.url);

  }



  guardar(recibo: ReciboCliente): Observable<ReciboCliente> {

    return this.http.post<ReciboCliente>(this.url, recibo);

  }



  eliminar(id: number): Observable<void> {

    return this.http.delete<void>(`${this.url}/${id}`);

  }


}
