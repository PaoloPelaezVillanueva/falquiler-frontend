import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  usuario = '';
  password = '';
  error = '';
  cargando = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    if (this.auth.estaAutenticada()) {
      void this.router.navigate(['/dashboard']);
      return;
    }

    if (this.route.snapshot.queryParamMap.get('sesion') === 'vencida') {
      this.error = 'Tu sesión terminó. Ingresa nuevamente para continuar.';
    }
  }

  ingresar(): void {
    this.error = '';
    const usuario = this.usuario.trim();

    if (!usuario || !this.password) {
      this.error = 'Escribe tu usuario y contraseña.';
      return;
    }

    this.cargando = true;
    this.auth.login(usuario, this.password).subscribe({
      next: () => {
        this.password = '';
        this.cargando = false;
        void this.router.navigate(['/dashboard']);
      },
      error: error => {
        this.cargando = false;
        this.error = error.status === 401
          ? 'Usuario o contraseña incorrectos.'
          : 'No se pudo iniciar sesión. Espera un momento e inténtalo nuevamente.';
      }
    });
  }
}
