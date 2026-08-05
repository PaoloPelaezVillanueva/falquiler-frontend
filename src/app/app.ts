import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sistema-alquileres');

  constructor(public router: Router) {}

  get isLogin(): boolean {
    return this.router.url === '/';
  }

  cerrarSesion(): void {
    this.router.navigate(['/']);
  }
}
