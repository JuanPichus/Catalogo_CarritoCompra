import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { Producto } from '../modelos/producto';
import { Productos } from '../servicios/producto';
import { CarritoService } from '../servicios/carrito.service';
import { CarritoComponent } from '../componentes/carrito/carrito.component';
import { CommonModule } from "@angular/common";
@Component({
    selector: 'app-catalogo',
    templateUrl: './catalogo.html',
    styleUrls: ['./catalogo.css'],
    standalone: true,
    imports: [CommonModule, CarritoComponent]
})
export class Catalogo implements OnInit {
    productos: Producto[] = [];
    loading = true;
    error: string | null = null;
    private carritoService = inject(CarritoService);
    constructor(
        private productosService: Productos,
        private cdr: ChangeDetectorRef
    ) {}
    async ngOnInit(): Promise<void> {
        try {
            this.productos = await this.productosService.getProductos();
            this.loading = false;
            this.cdr.detectChanges();
        } catch (error) {
            this.error = 'Error';
            this.loading = false;
            this.cdr.detectChanges();
        }
    }
    agregar(producto: Producto) {
        this.carritoService.agregar(producto);
    }
}