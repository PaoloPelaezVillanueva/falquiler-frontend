import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface LoginResponse {
  token: string;
  nombre: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  static readonly TOKEN_KEY = 'falquiler_token';
  private readonly url = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.url}/login`, { username, password }).pipe(
      tap(response => sessionStorage.setItem(AuthService.TOKEN_KEY, response.token))
    );
  }

  despertar(): Observable<{ estado: string }> {
    return this.http.get<{ estado: string }>(`${this.url}/health`);
  }

  token(): string | null {
    return sessionStorage.getItem(AuthService.TOKEN_KEY);
  }

  estaAutenticada(): boolean {
    return Boolean(this.token());
  }

  cerrarSesion(): void {
    const token = this.token();
    sessionStorage.removeItem(AuthService.TOKEN_KEY);

    if (token) {
      const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
      this.http.post<void>(`${this.url}/logout`, {}, { headers }).subscribe({ error: () => undefined });
    }
  }

  limpiarSesion(): void {
    sessionStorage.removeItem(AuthService.TOKEN_KEY);
  }
}
