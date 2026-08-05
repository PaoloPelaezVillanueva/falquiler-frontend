import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ReciboServicio } from '../../models/recibo-servicio';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn:'root'
})
export class ReciboServicioService {


private url = `${environment.apiUrl}/recibos-servicio`;



constructor(private http:HttpClient){}




listar():Observable<ReciboServicio[]>{

return this.http.get<ReciboServicio[]>(this.url);

}



guardar(recibo:ReciboServicio):Observable<ReciboServicio>{

return this.http.post<ReciboServicio>(this.url, recibo);

}



eliminar(id:number):Observable<void>{

return this.http.delete<void>(`${this.url}/${id}`);

}


}
