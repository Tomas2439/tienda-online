import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto as ProductoModel } from '../models/producto.model';
import { ProductoService } from '../services/producto';

@Component({
  selector: 'app-formulario-producto',
  imports: [FormsModule],
  templateUrl: './formulario-producto.html',
  styleUrl: './formulario-producto.css'
})
export class FormularioProducto implements OnInit {
  productoId: string | null = null;
  descripcionInput: string = '';
  precioInput: number | null = null;
  mensajeError: string = '';

  constructor(
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.productoId = idParam;
      this.productoService.getProductoById(idParam).subscribe({
        next: (producto) => {
          this.descripcionInput = producto.descripcion;
          this.precioInput = producto.precio;
        },
        error: () => {
          // Si el ID no existe en MockAPI, vuelve al inicio
          this.router.navigate(['/']);
        }
      });
    }
  }

  guardarProducto(): void {
    const descripcion = this.descripcionInput.trim();
    if (descripcion === '' || this.precioInput === null || this.precioInput <= 0) {
      this.mensajeError = 'Ingrese una descripción y un precio mayor a 0.';
      return;
    }

    const productoData: ProductoModel = {
      descripcion,
      precio: this.precioInput
    };

    if (this.productoId !== null) {
      // Modo Edición (PUT)
      this.productoService.editarProducto(this.productoId, productoData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => console.error('Error al editar:', err)
      });
    } else {
      // Modo Agregar (POST)
      this.productoService.agregarProducto(productoData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => console.error('Error al agregar:', err)
      });
    }
  }

  borrarProducto(): void {
    if (this.productoId !== null) {
      this.productoService.borrarProducto(this.productoId).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => console.error('Error al borrar:', err)
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }
}