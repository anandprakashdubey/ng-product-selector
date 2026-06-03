import { effect, inject, Injectable } from '@angular/core';
import { ProductService } from '../product/product.service';
import { Review } from './review';
import { httpResource } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private reviewsUrl = 'api/reviews';
  private productServices = inject(ProductService);

  reviewsResource = httpResource<Review[]>(
    () => {
      const p = this.productServices.selectedProduct();
      if (p) {
        return `${this.reviewsUrl}?productId=^${p?.id}$`;
      } else {
        return undefined;
      }
    },
    {
      defaultValue: [],
    },
  );

  // reviewsResource = httpResource<Review[]>(() => ({
  //   url: this.reviewsUrl,
  //   method: 'GET',
  //   headers: { 'Content-Type': 'application/json' },
  //   params: {
  //     productId: `^${this.productServices.selectedProduct()?.id ?? 0}$`,
  //   },
  // }));

  eff = effect(() => console.log('loading reviews', this.reviewsResource.isLoading()));
}
