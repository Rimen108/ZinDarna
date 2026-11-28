
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { KeycloakService } from '../auth/keycloak.service';

import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  private cdr = inject(ChangeDetectorRef);
  private productService = inject(ProductService);

  products: Product[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({

      next: (data) => {
        this.products = data;
        this.loading = false;

        // Actualiser l'affichage
        this.cdr.detectChanges();

        console.log('Produits récupérés :', data);
        console.log('Nombre de produits :', this.products.length);
      },

      error: (error) => {
        console.error('Erreur lors du chargement des produits :', error);

        this.errorMessage = 'Impossible de charger les produits.';
        this.loading = false;

        // Actualiser l'affichage
        this.cdr.detectChanges();
      }

    });
  }
  readonly keycloakService = inject(KeycloakService);
}
