import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Producto } from '../producto/producto';
import { Producto as ProductoModel } from '../models/producto.model';
import { ProductoService } from '../services/producto';

@Component({
  selector: 'app-listado-productos',
  imports: [Producto],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css'
})
export class ListadoProductos implements OnInit {
  titulo = 'Listado de Productos';
  productos = signal<ProductoModel[]>([]);

  constructor(
    private productoService: ProductoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productoService.getProductos().subscribe({
      next: (datos) => {
        this.productos.set(datos);
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
      }
    });
  }

  irAgregar(): void {
    this.router.navigate(['/agregar']);
  }
}