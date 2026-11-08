import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../../core/models/producto.model';
import { Categoria } from '../../core/models/categoria.model';
import { ProductoService } from '../../core/services/producto.service';
import { CategoriaService } from '../../core/services/categoria.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.css'
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  categorias: Categoria[] = [];
  error = '';
  esAdmin = false;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.esAdmin = this.authService.isAdmin();
    this.cargar();
  }

  cargar(): void {
    this.categoriaService.findAll().subscribe({
      next: data => this.categorias = data
    });

    this.productoService.findAll().subscribe({
      next: data => this.productos = data,
      error: () => this.error = 'No se pudieron cargar los productos'
    });
  }

  nombreCategoria(categoriaId: number): string {
    const categoria = this.categorias.find(c => c.id === categoriaId);
    return categoria ? categoria.nombre : String(categoriaId);
  }

  eliminar(id: number | undefined): void {
    if (!id || !confirm('¿Eliminar este producto?')) {
      return;
    }

    this.productoService.delete(id).subscribe({
      next: () => this.cargar(),
      error: () => this.error = 'No se pudo eliminar el producto'
    });
  }
}
