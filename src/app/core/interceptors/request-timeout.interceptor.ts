import { ApplicationRef, inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { finalize, timeout } from 'rxjs';

const TIEMPO_MAXIMO_MS = 12000;
const TIEMPO_LOGIN_MS = 90000;

/**
 * Evita peticiones infinitas y actualiza la vista al terminar cada operación.
 * Angular 21 es zoneless por defecto, por lo que los cambios hechos dentro de
 * una suscripción HTTP necesitan notificar explícitamente a la interfaz.
 */
export const requestTimeoutInterceptor: HttpInterceptorFn = (request, next) => {
  const applicationRef = inject(ApplicationRef);

  return next(request).pipe(
    timeout(request.url.endsWith('/auth/login') ? TIEMPO_LOGIN_MS : TIEMPO_MAXIMO_MS),
    finalize(() => queueMicrotask(() => {
      for (const component of applicationRef.components) {
        component.changeDetectorRef.detectChanges();
      }
    }))
  );
};
