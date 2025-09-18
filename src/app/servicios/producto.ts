import { Injectable } from '@angular/core';
import { Producto } from '../modelos/producto';
@Injectable({
    providedIn: 'root'
})
export class Productos {
    private productos: Producto[] = [
        { id: 1, nombre: 'Producto 1', descripcion: 'Descripción del producto 1', precio: 100 },
        { id: 2, nombre: 'Producto 2', descripcion: 'Descripción del producto 2', precio: 200 },
        { id: 3, nombre: 'Producto 3', descripcion: 'Descripción del producto 3', precio: 300 }
    ];
    constructor() {}
    async getProductos(): Promise<Producto[]> {
        return Promise.resolve(this.productos);
    }
}