import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCard {
  @Input() product!: Product;
  @Output() viewDetail = new EventEmitter<Product>();

  onCardClick() {
    if (this.product.available) {
      this.viewDetail.emit(this.product);
    }
  }
}
