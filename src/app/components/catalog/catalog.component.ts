import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card.component';
import { ProductModal } from '../product-modal/product-modal.component';
import { Product } from '../../core/models/product.model';
import { PRODUCTS } from '../../data/products.data';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard, ProductModal],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css',
})
export class Catalog {
  products: Product[] = PRODUCTS;
  
  activeCategory: 'all' | 'sweets' | 'snacks' = 'all';
  activeSubCategory: 'all' | 'packaged' | 'jarred' | 'others' = 'all';
  maxPriceLimit = 1000;
  sortBy = 'popularity';
  selectedProduct: Product | null = null;

  selectCategory(category: 'all' | 'sweets' | 'snacks') {
    this.activeCategory = category;
  }

  selectSubCategory(subCategory: 'all' | 'packaged' | 'jarred' | 'others') {
    this.activeSubCategory = subCategory;
  }

  getFilteredProducts(): Product[] {
    let filtered = this.products.filter(product => {
      const matchesCategory = 
        this.activeCategory === 'all' || 
        product.category === this.activeCategory;
      const matchesSubCategory = 
        this.activeSubCategory === 'all' || 
        product.subCategory === this.activeSubCategory;
      const matchesPrice = product.price <= this.maxPriceLimit;
      
      return matchesCategory && matchesSubCategory && matchesPrice;
    });

    // Sorting Logic
    if (this.sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      // Default / Popularity (by ID)
      filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  }

  openProductDetails(product: Product) {
    this.selectedProduct = product;
  }

  closeProductDetails() {
    this.selectedProduct = null;
  }
}
