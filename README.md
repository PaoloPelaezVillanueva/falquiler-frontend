# Sistema de alquileres Frontend

Interfaz en Angular y TypeScript para administrar clientes, alquileres, gastos y recibos. Consume la [API Java y Spring Boot](https://github.com/PaoloPelaezVillanueva/falquiler-backend).

## Ejecutar en local

1. Arranca primero el [backend y su base PostgreSQL](https://github.com/PaoloPelaezVillanueva/falquiler-backend#ejecutar-en-local).
2. Usa Node.js 22.12 o posterior en la serie 22 y npm. Ejecuta `npm ci` y luego `npm start`.
3. Abre `http://localhost:4200/` e inicia sesión con el usuario local creado al configurar la API. Prueba crear un cliente ficticio y abrir la pantalla de alquileres.

El servidor de desarrollo consume `http://localhost:8080/api` mediante `src/environments/environment.development.ts`. Para desplegar otra instancia, cambia la URL de producción y configura el origen permitido en el backend.

## Verificar

- `npm run build` compila la aplicación.
- `npm test -- --watch=false` ejecuta las pruebas unitarias.
