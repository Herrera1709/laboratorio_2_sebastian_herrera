import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username = '';
  password = '';
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/productos']);
    }
  }

  onSubmit(): void {
    this.error = '';
    this.authService.register({ username: this.username, password: this.password }).subscribe({
      next: () => this.router.navigate(['/productos']),
      error: () => this.error = 'No se pudo registrar. El usuario puede existir.'
    });
  }
}
