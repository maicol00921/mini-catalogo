import { Component } from "@angular/core";
import { Product, ProductFormComponent } from "./components/product-form-component/product-form-component";
import { ProductListComponent } from "./components/product-list-component/product-list-component"; 

@Component({
  selector: 'app-root',
  templateUrl:'app.html',
  standalone: false,
  styleUrl: 'app.scss',
})
export class AppComponent{
  productList: Product[]=[];

  addProduct(producto:Product){
    this.productList.push(producto)
  }
  deleteProduct(id:number){
    this.productList = this.productList.filter(p=> p.id !== id);
  }
}