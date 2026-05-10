import { Injectable } from '@angular/core';
import { Iproduct } from '../../../shared/interfaces/iproduct';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
   private products: Iproduct[] = [];

  selectedCat: string = '';
  totalPrice: number = 0;

  // =====================
  // GET FROM API
  // =====================
  async getProducts() {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();

    this.products = data.products;
    return this.products;
  }

  // =====================
  // LOCAL GET
  // =====================
  getLocalProducts() {
    return this.products;
  }

  // =====================
  // ADD
  // =====================
  addProduct(product: Iproduct) {
    this.products.push(product);
  }

  // =====================
  // UPDATE
  // =====================
  updateProduct(updated: Iproduct) {
    const index = this.products.findIndex(p => p.id === updated.id);
    if (index !== -1) {
      this.products[index] = updated;
    }
  }

  // =====================
  // DELETE
  // =====================
  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  // =====================
  // GET BY ID
  // =====================
  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }

}
