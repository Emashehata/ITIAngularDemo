import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product/product.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [ReactiveFormsModule  ,CommonModule,],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent implements OnInit {

  productForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.productForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(1)]],
      category: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      thumbnail: ['', Validators.required]
    });
  }

  onSubmit() {

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    console.log("VALID FORM:", this.productForm.value);

    this.productService.addProduct({
      id: Date.now(),
      title: this.productForm.value.title,
      price: this.productForm.value.price,
      category: this.productForm.value.category,
      stock: this.productForm.value.stock,
      description: this.productForm.value.description,
      thumbnail: this.productForm.value.thumbnail,


      rating: 0,
      discountPercentage: 0,
      images: [],
      tags: [],
      brand: '',
      sku: '',
      weight: 0,
      dimensions: { width: 0, height: 0, depth: 0 },
      warrantyInformation: '',
      shippingInformation: '',
      availabilityStatus: '',
      reviews: [],
      returnPolicy: '',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        barcode: '',
        qrCode: ''
      },
      imageUrl: '',
      categoryId: 0,
      quantity: 0,
      name: ''
    });

    this.router.navigate(['/products']);
  }

  // getters
  get title() { return this.productForm.get('title'); }
  get price() { return this.productForm.get('price'); }
  get category() { return this.productForm.get('category'); }
  get stock() { return this.productForm.get('stock'); }
  get description() { return this.productForm.get('description'); }
  get thumbnail() { return this.productForm.get('thumbnail'); }
}
