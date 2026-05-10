import { Component } from '@angular/core';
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
  categoriesList: Icategory[] = [];
  selectedCat: string = '';
  totalPrice: number = 0;

  constructor(private productService: ProductService) {}

  // =====================
  // CATEGORIES FROM CHILD
  // =====================
  onCategoriesReady(categories: Icategory[]) {
    this.categoriesList = categories;

    if (categories.length > 0) {
      this.selectedCat = categories[0].name;
      this.productService.selectedCat = this.selectedCat;
    }
  }

  // =====================
  // FILTER CHANGE
  // =====================
  onFilterChange() {
    this.productService.selectedCat = this.selectedCat;
  }

  // =====================
  // TOTAL PRICE FROM CHILD
  // =====================
  onTotalChanged(price: number) {
    this.totalPrice = price;
    this.productService.totalPrice = price;
  }

  // =====================
  // RESET TOTAL
  // =====================
  onResetTotal() {
    this.totalPrice = 0;
    this.productService.totalPrice = 0;
  }
}
