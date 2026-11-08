import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Categoria } from '../../core/models/categoria.model';
import { CategoriaService } from '../../core/services/categoria.service';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.css'
})
export class CategoriaFormComponent implements OnInit {
  id: number | null = null;
  categoria: Categoria = { nombre: '', descripcion: '' };
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoriaService: CategoriaService
  ) {}

  get esEdicion(): boolean {
    return this.id !== null;
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.categoriaService.findById(this.id).subscribe({
        next: data => this.categoria = data,
        error: () => this.error = 'No se encontró la categoría'
      });
    }
  }

  onSubmit(): void {
    this.error = '';
    const request$ = this.esEdicion
      ? this.categoriaService.update(this.id!, this.categoria)
      : this.categoriaService.create(this.categoria);

    request$.subscribe({
      next: () => this.router.navigate(['/categorias']),
      error: () => this.error = 'No se pudo guardar la categoría'
    });
  }
}
