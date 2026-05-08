import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Iproduct } from '../../shared/interfaces/iproduct';
import { CommonModule, NgClass, NgStyle } from '@angular/common';
import { FirstThreePipe } from '../../shared/pipes/first-three-pipe';
import { CustomDir } from '../../shared/directives/custom-dir';
import { DarkMode } from '../../shared//directives/dark-mode';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../shared/interfaces/icategory';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FirstThreePipe, CustomDir, DarkMode, NgClass, NgStyle, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
  public products: Iproduct[] = [];
  public TotalPrice: number = 0;
  public filteratedList: Iproduct[] = [];
  public catList: Icategory[] = [];

  @Input() public SelectedCat: string = '';
  @Output() public totalChanged: EventEmitter<number> = new EventEmitter<number>();
  @Output() public dataLoaded: EventEmitter<void> = new EventEmitter<void>();
  @Output() public categoriesReady: EventEmitter<Icategory[]> = new EventEmitter<Icategory[]>();

  static async fetchProducts() {
    try {
      const response = await fetch('https://dummyjson.com/products');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("products array: ");
      console.log(data.products);
      return data.products;
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  constructor() {
    this.TotalPrice = 0;
    this.SelectedCat = "";
    this.filteratedList = [];
    this.catList = [];

    Products.fetchProducts().then((data) => {
      if (data) {
        this.products = data;
        this.filteratedList = [...this.products];
        console.log("filterste array after fetch: ");
        console.log(this.filteratedList);

        this.catList = this.products
          .map(p => p.category)
          .filter((value, index, self) => self.indexOf(value) === index)
          .map(c => ({ id: this.products.findIndex(p => p.category === c) + 1, name: c }));

        console.log("catList array after fetch: ");
        console.log(this.catList);

        this.categoriesReady.emit(this.catList);
        this.dataLoaded.emit();
      } else {
        console.error("No data received from fetchProducts");
      }
    });
  }

  buyProduct(inp: any, p: Iproduct) {
    if (inp.value <= p.stock) {
      this.TotalPrice += inp.value * p.price;
      p.stock -= inp.value;
      inp.value = 0;
      this.totalChanged.emit(this.TotalPrice);
    } else {
      alert("Not enough stock available");
    }
  }

  prdFilteration() {
    if (!this.SelectedCat) {
      this.filteratedList = [...this.products];
    } else {
      this.filteratedList = this.products.filter((prd) => prd.category === this.SelectedCat);
    }
    console.log("filterste array after filteration: ");
    console.log(this.filteratedList);
    console.log("SelectedCat: " + this.SelectedCat);
  }
}
