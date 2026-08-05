import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const token = sessionStorage.getItem(AuthService.TOKEN_KEY);
  const esApi = request.url.startsWith(environment.apiUrl);
  const esLogin = request.url.endsWith('/auth/login');

  const authenticatedRequest = esApi && token && !esLogin
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(authenticatedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (esApi && !esLogin && error.status === 401) {
        sessionStorage.removeItem(AuthService.TOKEN_KEY);
        void router.navigate(['/'], { queryParams: { sesion: 'vencida' } });
      }
      return throwError(() => error);
    })
  );
};
