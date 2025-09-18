import { Component, inject } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto';
import { CarritoComponent } from '../carrito/carrito.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, CarritoComponent],
  templateUrl: './catalogo.component.html'
})
export class CatalogoComponent {
  private carritoService = inject(CarritoService);

  productos: Producto[] = [
    { id: 1, nombre: 'Producto 1', descripcion: 'Descripción 1', precio: 100 },
    { id: 2, nombre: 'Producto 2', descripcion: 'Descripción 2', precio: 200 },
    { id: 3, nombre: 'Producto 3', descripcion: 'Descripción 3', precio: 300 },
    { id: 4, nombre: 'Producto 4', descripcion: 'Descripción 4', precio: 400 },
    { id: 5, nombre: 'Producto 5', descripcion: 'Descripción 5', precio: 500 }
  ];

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }

  trackByProducto(index: number, producto: any): any {
    return producto.id;
  }
}