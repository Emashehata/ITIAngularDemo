import { Component, inject, computed } from '@angular/core';
import { Products } from '../products/products';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../shared/interfaces/icategory';
import { ProductService } from '../../core/services/product/product.service';

@Component({
  selector: 'app-products-parent',
  imports: [Products, FormsModule, CommonModule],
  templateUrl: './products-parent.html',
  styleUrl: './products-parent.css',
})
export class ProductsParent {

   private productService = inject(ProductService);

  productsList = this.productService.products;

  selectedCat = this.productService.selectedCat;

  totalPrice = this.productService.totalPrice;

  filteratedList = computed(() => {

    if (!this.selectedCat()) {
      return this.productsList();
    }

    return this.productsList().filter(
      p => p.category?.name == this.selectedCat()
    );

  });

  buy(price: number) {
    this.totalPrice.set(this.totalPrice() + price);
  }

}
