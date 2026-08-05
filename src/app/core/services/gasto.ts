import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Gasto } from '../../models/gasto';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn:'root'
})
export class GastoService {


  private url = `${environment.apiUrl}/gastos`;


  constructor(private http:HttpClient){}



  listar():Observable<Gasto[]>{

    return this.http.get<Gasto[]>(this.url);

  }



  guardar(gasto:Gasto):Observable<Gasto>{

    return this.http.post<Gasto>(this.url,gasto);

  }

  actualizar(id:number,gasto:Gasto):Observable<Gasto>{

    return this.http.put<Gasto>(`${this.url}/${id}`,gasto);

  }



  eliminar(id:number):Observable<void>{

    return this.http.delete<void>(`${this.url}/${id}`);

  }


}
