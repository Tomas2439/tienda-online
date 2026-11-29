import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Producto as ProductoModel } from '../models/producto.model';

@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.html',
  styleUrl: './producto.css'
})
export class Producto {
  @Input() producto!: ProductoModel;

  constructor(private router: Router) {}

  editarProducto(id?: string): void {
    if (id) {
      this.router.navigate(['/editar', id]);
    }
  }
}