import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { Router } from '@angular/router';

@Component({
  selector: 'app-purchase-entry',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatDividerModule,
    MatChipsModule
  ],
  templateUrl: './purchase-entry.html',
  styleUrls: ['./purchase-entry.css']
})
export class PurchaseEntryComponent {

  form: FormGroup;

  cols = ['item', 'price', 'qty', 'discount', 'subtotal', 'action'];

  items: PurchaseItem[] = [];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      purchaseDate: [new Date()],
      vendor: ['BHARAT | 1415456151'],
      billNo: [''],
      narration: ['']
    });
  }

  /** ADD ITEM */
  addItem() {
    this.items.push({
      item: 'Sukoon Signature Massage',
      price: 4200,
      qty: 1,
      discount: 0,
      subtotal: 4200
    });
  }

  /** REMOVE ITEM */
  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  /** UPDATE SUBTOTAL WHEN QTY / DISCOUNT CHANGES */
  updateItem(item: PurchaseItem) {
    const discountAmount = (item.price * item.qty * item.discount) / 100;
    item.subtotal = (item.price * item.qty) - discountAmount;
  }

  /** TOTAL */
  get total(): number {
    return this.items.reduce((sum, i) => sum + i.subtotal, 0);
  }
  goToPurchasesearch() {
    this.router.navigate(['/search-purchase']);
  }
}

/** MODEL */
export interface PurchaseItem {
  item: string;
  price: number;
  qty: number;
  discount: number;
  subtotal: number;
}
