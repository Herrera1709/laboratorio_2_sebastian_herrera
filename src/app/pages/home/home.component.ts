import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section>
      <h2>Bienvenido, {{ username }}</h2>
      <p>Rol: {{ rol }}</p>
      <p>Aquí irán productos y categorías en el siguiente commit.</p>
      <button type="button" (click)="logout()">Cerrar sesión</button>
    </section>
  `
})
export class HomeComponent {
  username = this.authService.getUsername();
  rol = this.authService.getRol();

  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
