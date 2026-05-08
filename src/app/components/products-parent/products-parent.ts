import { Component, ViewChild, ContentChild, AfterViewInit } from '@angular/core';
import { Products } from '../products/products';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DynamicButton } from '../dynamic-button/dynamic-button';
import { Icategory } from '../../shared/interfaces/icategory';

@Component({
  selector: 'app-products-parent',
  imports: [Products, FormsModule, CommonModule, DynamicButton],
  templateUrl: './products-parent.html',
  styleUrl: './products-parent.css',
})
export class ProductsParent {
  public totalPrice: number = 0;
  public selectedCat: string = '';
  public categoriesList: Icategory[] = [];

  @ViewChild(Products) productsComp!: Products;
  @ContentChild('projected') projectedContent: any;

  onCategoriesReady(categories: Icategory[]) {
    this.categoriesList = categories;
    if (categories.length > 0) {
      this.selectedCat = categories[0].name;
      setTimeout(() => {
        if (this.productsComp) {
          this.productsComp.SelectedCat = this.selectedCat;
          this.productsComp.prdFilteration();
        }
      });
    }
  }

  onFilterChange() {
    if (this.productsComp) {
      this.productsComp.SelectedCat = this.selectedCat;
      this.productsComp.prdFilteration();
    }
  }

  onResetTotal() {
    this.totalPrice = 0;
    if (this.productsComp) {
      this.productsComp.TotalPrice = 0;
      this.productsComp.totalChanged.emit(0);
    }
  }

  onTotalChanged(price: number) {
    this.totalPrice = price;
  }
}
