import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 

import { AppComponent } from './app';
import { ProductFormComponent } from './components/product-form-component/product-form-component';
import { ProductListComponent } from './components/product-list-component/product-list-component';

@NgModule({
  declarations: [
    AppComponent,
    ProductFormComponent, 
    ProductListComponent  
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }