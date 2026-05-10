 import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Iproduct } from '../../shared/interfaces/iproduct';
import { CommonModule, NgClass, NgStyle, CurrencyPipe } from '@angular/common';
import { CustomDir } from '../../shared/directives/custom-dir';
import { DarkMode } from '../../shared/directives/dark-mode';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../shared/interfaces/icategory';
import { ProductService } from '../../core/services/product/product.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [CommonModule, CustomDir, DarkMode, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
    @Output() categoriesReady = new EventEmitter<Icategory[]>();
  @Output() totalChanged = new EventEmitter<number>();

  products: Iproduct[] = [];
  filteratedList: Iproduct[] = [];
  selectedProduct: Iproduct | null = null;
  isLoading: boolean = true;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {
    this.init();

    // Reload data when navigating to this component
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.refreshData();
    });
  }

  // =====================
  // REFRESH DATA
  // =====================
  async refreshData() {
    this.isLoading = true;

    // Get fresh data from service
    this.products = this.productService.getLocalProducts();

    // If no products locally, fetch from API
    if (this.products.length === 0) {
      const data = await this.productService.getProducts();
      this.products = data;
    }

    this.filteratedList = [...this.products];

    // Update categories
    const uniqueCategories = [...new Set(this.products.map(p => p.category))];
    const categoryObjects: Icategory[] = uniqueCategories.map((name, index) => ({
      id: index + 1,
      name: name
    }));
    this.categoriesReady.emit(categoryObjects);

    this.applyFilter();
    this.isLoading = false;
  }

  // =====================
  // INIT DATA
  // =====================
  async init() {
    this.isLoading = true;

    // Fetch products from API
    const data = await this.productService.getProducts();
    this.products = data;
    this.filteratedList = data;

    // Extract unique categories from products
    const uniqueCategories = [...new Set(this.products.map(p => p.category))];
    const categoryObjects: Icategory[] = uniqueCategories.map((name, index) => ({
      id: index + 1,
      name: name
    }));
    this.categoriesReady.emit(categoryObjects);

    // Emit current total price
    this.totalChanged.emit(this.productService.totalPrice);

    this.isLoading = false;
  }

  // =====================
  // FILTER INPUT
  // =====================
  private _selectedCat: string = '';

  @Input()
  set SelectedCat(value: string) {
    this._selectedCat = value;
    this.applyFilter();
  }

  get SelectedCat() {
    return this._selectedCat;
  }

  // =====================
  // APPLY FILTER
  // =====================
  applyFilter() {
    if (!this.products.length) return;

    if (!this._selectedCat) {
      this.filteratedList = [...this.products];
    } else {
      this.filteratedList = this.products.filter(
        p => p.category === this._selectedCat
      );
    }
  }

  // =====================
  // ADD
  // =====================
  openAddForm() {
    this.router.navigate(['/add']);
  }

  // =====================
  // EDIT
  // =====================
  openEditForm(p: Iproduct) {
    this.router.navigate(['/edit', p.id]);
  }

  // =====================
  // DELETE
  // =====================
  openDeleteModal(p: Iproduct) {
    this.selectedProduct = p;
  }

  confirmDelete() {
    if (!this.selectedProduct) return;

    this.productService.deleteProduct(this.selectedProduct.id);
    this.syncData();
    this.selectedProduct = null;
  }

  cancelDelete() {
    this.selectedProduct = null;
  }

  // =====================
  // SYNC WITH SERVICE
  // =====================
  syncData() {
    this.products = this.productService.getLocalProducts();
    this.applyFilter();
  }

  // =====================
  // BUY PRODUCT
  // =====================
  buyProduct(inp: any, p: Iproduct) {
    const qty = Number(inp.value);

    if (qty <= 0) {
      alert('Please enter a valid quantity greater than 0');
      return;
    }

    if (qty <= p.stock) {
      const totalToAdd = qty * p.price;
      const newTotal = this.productService.totalPrice + totalToAdd;

      this.productService.totalPrice = newTotal;
      p.stock -= qty;

      // Emit the new total to parent
      this.totalChanged.emit(newTotal);

      // Reset input
      inp.value = 0;

      // Show success message
      alert(`Successfully purchased ${qty} ${p.title}(s)! Total: ${totalToAdd} EUR`);
    } else {
      alert(`Only ${p.stock} items available in stock!`);
    }
  }
}
