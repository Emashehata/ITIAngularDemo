import { Injectable, signal, computed } from '@angular/core';
import { Iproduct } from '../../../shared/interfaces/iproduct';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // ── Writable Signals ────────────────────────────────────────────────────
  products       = signal<Iproduct[]>([]);
  selectedCat    = signal<string>('');
  totalPrice     = signal<number>(0);
  isLoading      = signal<boolean>(false);
  errorMessage   = signal<string>('');

  // ── Computed Signals ────────────────────────────────────────────────────

  // auto-filters products whenever selectedCat or products change
  filteredProducts = computed(() => {
    const cat = this.selectedCat();
    const all = this.products();
    return cat ? all.filter(p => p.category === cat) : all;
  });

  // all unique category names
  categories = computed(() => {
    return [...new Set(this.products().map(p => p.category))];
  });

  // total price of all products
  computedTotalPrice = computed(() => {
    return this.products().reduce((sum, p) => sum + p.price, 0);
  });

  // =====================
  // GET FROM API
  // =====================
  async getProducts(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const res  = await fetch('https://dummyjson.com/products');
      const data = await res.json();
      this.products.set(data.products);
    } catch (err) {
      this.errorMessage.set('Failed to load products. Please try again.');
      console.error(err);
    } finally {
      this.isLoading.set(false);
    }
  }

  // =====================
  // ADD
  // =====================
  addProduct(product: Iproduct): void {
    this.products.update(prev => [...prev, product]);
  }

  // =====================
  // UPDATE
  // =====================
  updateProduct(updated: Iproduct): void {
    this.products.update(prev =>
      prev.map(p => p.id === updated.id ? updated : p)
    );
  }

  // =====================
  // DELETE
  // =====================
  deleteProduct(id: number): void {
    this.products.update(prev => prev.filter(p => p.id !== id));
  }

  // =====================
  // GET BY ID
  // =====================
  getProductById(id: number): Iproduct | undefined {
    return this.products().find(p => p.id === id);
  }

  // =====================
  // SET CATEGORY FILTER
  // =====================
  setCategory(cat: string): void {
    this.selectedCat.set(cat);
  }

  // =====================
  // CLEAR CATEGORY FILTER
  // =====================
  clearCategory(): void {
    this.selectedCat.set('');
  }
}
