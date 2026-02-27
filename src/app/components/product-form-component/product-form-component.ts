export interface Product {
  id: number;
  name: string;
  price: number;
}
import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form-component.html',
  standalone: false,
  styleUrl: 'product-form-component.scss',
})
export class ProductFormComponent {
  nombreprod: string=''
  precioprod: number=0;

  @Output()
  prodCreado= new
  EventEmitter<Product>();

  onAddProduct() {
    const newProduct: Product= {
      id: Math.random(),
      name: this.nombreprod,
      price:this.precioprod
    
    };
 this.prodCreado.emit(newProduct);
    this.nombreprod='';
    this.precioprod=0;
  }
}