import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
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
export class Login implements OnInit, OnDestroy {
  usuario = '';
  password = '';
  error = '';
  cargando = false;
  mensajeCarga = '';
  private avisoEspera?: number;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (this.auth.estaAutenticada()) {
      void this.router.navigate(['/dashboard']);
      return;
    }

    if (this.route.snapshot.queryParamMap.get('sesion') === 'vencida') {
      this.error = 'Tu sesión terminó. Ingresa nuevamente para continuar.';
    }

    // La instancia gratuita de Render se despierta desde que se abre el login.
    this.auth.despertar().subscribe({ error: () => undefined });
  }

  ngOnDestroy(): void {
    this.limpiarAviso();
  }

  ingresar(): void {
    this.error = '';
    const usuario = this.usuario.trim();

    if (!usuario || !this.password) {
      this.error = 'Escribe tu usuario y contraseña.';
      return;
    }

    this.cargando = true;
    this.mensajeCarga = 'Verificando tus datos…';
    this.avisoEspera = window.setTimeout(() => {
      this.mensajeCarga = 'Estamos despertando el sistema. Puede tardar hasta un minuto la primera vez.';
      this.changeDetector.detectChanges();
    }, 3500);
    this.auth.login(usuario, this.password).subscribe({
      next: () => {
        this.limpiarAviso();
        this.password = '';
        this.cargando = false;
        void this.router.navigate(['/dashboard']);
      },
      error: error => {
        this.limpiarAviso();
        this.cargando = false;
        this.error = error.status === 401
          ? 'Usuario o contraseña incorrectos.'
          : 'No se pudo iniciar sesión. Espera un momento e inténtalo nuevamente.';
      }
    });
  }

  private limpiarAviso(): void {
    if (this.avisoEspera) {
      window.clearTimeout(this.avisoEspera);
      this.avisoEspera = undefined;
    }
    this.mensajeCarga = '';
  }
}
