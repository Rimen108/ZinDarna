
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  product: Product | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage = 'Product not found.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    this.productService.getProductById(id).subscribe({

      next: (data) => {
        this.product = data;
        this.loading = false;

        this.cdr.detectChanges();

        console.log('Produit récupéré :', data);
      },

      error: (error) => {
        console.error('Erreur lors du chargement du produit :', error);

        this.errorMessage = 'Unable to load this product.';
        this.loading = false;

        this.cdr.detectChanges();
      }

    });
  }
}
