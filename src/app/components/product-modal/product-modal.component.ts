import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.css',
})
export class ProductModal implements OnChanges, OnDestroy {
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['product']) {
      if (this.product) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
    }
  }

  ngOnDestroy() {
    document.body.classList.remove('modal-open');
  }

  onClose() {
    this.close.emit();
  }

  // Prevent closing when clicking on the content card itself
  onModalContentClick(event: MouseEvent) {
    event.stopPropagation();
  }
}
