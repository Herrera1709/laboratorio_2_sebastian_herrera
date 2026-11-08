import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Producto } from '../../core/models/producto.model';
import { Categoria } from '../../core/models/categoria.model';
import { ProductoService } from '../../core/services/producto.service';
import { CategoriaService } from '../../core/services/categoria.service';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  id: number | null = null;
  categorias: Categoria[] = [];
  producto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    cantidadStock: 0,
    categoriaId: 0
  };
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) {}

  get esEdicion(): boolean {
    return this.id !== null;
  }

  ngOnInit(): void {
    this.categoriaService.findAll().subscribe({
      next: data => {
        this.categorias = data;
        if (!this.esEdicion && data.length > 0) {
          this.producto.categoriaId = data[0].id!;
        }
      }
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.productoService.findById(this.id).subscribe({
        next: data => this.producto = data,
        error: () => this.error = 'No se encontró el producto'
      });
    }
  }

  onSubmit(): void {
    this.error = '';
    const request$ = this.esEdicion
      ? this.productoService.update(this.id!, this.producto)
      : this.productoService.create(this.producto);

    request$.subscribe({
      next: () => this.router.navigate(['/productos']),
      error: () => this.error = 'No se pudo guardar el producto'
    });
  }
}
