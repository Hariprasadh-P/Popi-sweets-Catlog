import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../data/products.data';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class Dashboard {
  totalProducts = PRODUCTS.length;
  availableProducts = PRODUCTS.filter(p => p.available).length;
  sweetsCount = PRODUCTS.filter(p => p.category === 'sweets').length;
  snacksCount = PRODUCTS.filter(p => p.category === 'snacks').length;
  
  // Dynamic favorites from data file
  favorites: Product[] = PRODUCTS.slice(0, 4);
}
