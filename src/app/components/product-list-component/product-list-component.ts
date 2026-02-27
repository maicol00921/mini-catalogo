import { Component, Input, Output, EventEmitter, input } from "@angular/core";
import { Product } from "../product-form-component/product-form-component";

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list-component.html',
  standalone: false,
  styleUrl: 'product-list-component.scss',
})
export class ProductListComponent {
  @Input()
  productos: Product[]= []
  @Output()
  Borrarprod= new EventEmitter<number>();

  onDelete(id: number){
    this.Borrarprod.emit(id)
  }
}
