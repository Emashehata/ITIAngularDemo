import { Component, Input, Output, EventEmitter, inject, computed } from '@angular/core';
import { Iproduct } from '../../shared/interfaces/iproduct';
import { CommonModule } from '@angular/common';
import { CustomDir } from '../../shared/directives/custom-dir';
import { DarkMode } from '../../shared/directives/dark-mode';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../shared/interfaces/icategory';
import { ProductService } from '../../core/services/product/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, CustomDir, DarkMode, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {

  @Output() categoriesReady = new EventEmitter<Icategory[]>();
  @Output() totalChanged    = new EventEmitter<number>();

  // ── Services ────────────────────────────────────────────────────────────
  private productService = inject(ProductService);
  private router         = inject(Router);

  // ── Read signals from service directly ──────────────────────────────────
  products      = this.productService.products;
  isLoading     = this.productService.isLoading;
  errorMessage  = this.productService.errorMessage;
  totalPrice    = this.productService.totalPrice;

  selectedProduct: Iproduct | null = null;

  // ── Computed: filtered list based on selectedCat signal ─────────────────
  filteratedList = this.productService.filteredProducts;

  // ── Computed: unique categories ──────────────────────────────────────────
  categoryObjects = computed<Icategory[]>(() =>
    this.productService.categories().map((name, index) => ({
      id: index + 1,
      name,
    }))
  );

  // =====================
  // INIT
  // =====================
  constructor() {
    this.init();
  }

  async init(): Promise<void> {
    await this.productService.getProducts();

    // Emit categories to parent after load
    this.categoriesReady.emit(this.categoryObjects());

    // Emit current total price
    this.totalChanged.emit(this.productService.totalPrice());
  }

  // =====================
  // FILTER INPUT
  // =====================
  @Input()
  set SelectedCat(value: string) {
    this.productService.selectedCat.set(value); // update signal in service
  }

  get SelectedCat(): string {
    return this.productService.selectedCat();
  }

  // =====================
  // ADD
  // =====================
  openAddForm(): void {
    this.router.navigate(['/add']);
  }

  // =====================
  // EDIT
  // =====================
  openEditForm(p: Iproduct): void {
    this.router.navigate(['/edit', p.id]);
  }

  // =====================
  // DELETE
  // =====================
  openDeleteModal(p: Iproduct): void {
    this.selectedProduct = p;
  }

  confirmDelete(): void {
    if (!this.selectedProduct) return;

    this.productService.deleteProduct(this.selectedProduct.id);
    this.selectedProduct = null;
    // No need to sync — signal updates automatically
  }

  cancelDelete(): void {
    this.selectedProduct = null;
  }

  // =====================
  // BUY PRODUCT
  // =====================
  buyProduct(inp: any, p: Iproduct): void {
    const qty = Number(inp.value);

    if (qty <= 0) {
      alert('Please enter a valid quantity greater than 0');
      return;
    }

    if (qty <= p.stock) {
      const totalToAdd = qty * p.price;
      const newTotal   = this.productService.totalPrice() + totalToAdd;

      // ✅ update signal
      this.productService.totalPrice.set(newTotal);

      // update stock via service
      this.productService.updateProduct({ ...p, stock: p.stock - qty });

      // Emit new total to parent
      this.totalChanged.emit(newTotal);

      inp.value = 0;
      alert(`Successfully purchased ${qty} ${p.title}(s)! Total: ${totalToAdd} EUR`);
    } else {
      alert(`Only ${p.stock} items available in stock!`);
    }
  }
}
