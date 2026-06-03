import { Component, computed, effect, inject, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductData } from '../product-data';
import { Product } from '../product';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../product.service';
import { ReviewListComponent } from '../../reviews/review-list/review-list';

@Component({
  selector: 'app-product-selection',
  imports: [FormsModule, CurrencyPipe, ReviewListComponent],
  templateUrl: './product-selection.component.html',
  styleUrl: './product-selection.component.css',
})
export class ProductSelectionComponent {
  private productService = inject(ProductService);

  pageTitle = 'Product Selection';
  selectedProduct = this.productService.selectedProduct;
  // productResource = this.productService.getProductResource();
  // products = this.productResource.value;
  products = this.productService.productsResource.value;
  isLoading = this.productService.productsResource.isLoading;
  isError = this.productService.productsResource.error;
  errorMessage = computed(() => (this.isError() ? this.productService.productsResource.error : ''));

  //products = signal(ProductData.products);
  // quantity = signal(1);

  quantity = linkedSignal({
    source: this.selectedProduct,
    computation: () => 1,
  });

  total = computed(() =>
    this.selectedProduct() ? this.selectedProduct()!.price * this.quantity() : 0,
  );
  color = computed(() => (this.total() > 200 ? 'green' : 'blue'));

  onQuantityInc() {
    this.quantity.update((q) => q + 1);
  }
  onQuantityDec() {
    this.quantity.update((q) => Math.max(1, q - 1));
  }

  qtyEffect = effect(() => console.log(`Quantity changed to ${this.quantity()}`));
}
