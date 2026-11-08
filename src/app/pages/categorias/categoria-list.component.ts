import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Categoria } from '../../core/models/categoria.model';
import { CategoriaService } from '../../core/services/categoria.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-categoria-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categoria-list.component.html',
  styleUrl: './categoria-list.component.css'
})
export class CategoriaListComponent implements OnInit {
  categorias: Categoria[] = [];
  error = '';
  esAdmin = false;

  constructor(
    private categoriaService: CategoriaService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.esAdmin = this.authService.isAdmin();
    this.cargar();
  }

  cargar(): void {
    this.categoriaService.findAll().subscribe({
      next: data => this.categorias = data,
      error: () => this.error = 'No se pudieron cargar las categorías'
    });
  }

  eliminar(id: number | undefined): void {
    if (!id || !confirm('¿Eliminar esta categoría?')) {
      return;
    }

    this.categoriaService.delete(id).subscribe({
      next: () => this.cargar(),
      error: err => {
        if (err.status === 409) {
          this.error = err.error?.message || 'La categoría tiene productos asociados';
        } else {
          this.error = 'No se pudo eliminar la categoría';
        }
      }
    });
  }
}
