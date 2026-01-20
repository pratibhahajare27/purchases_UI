import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDividerModule } from '@angular/material/divider';

import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-search-purchase',
  templateUrl: './search-purchase.html',
  styleUrls: ['./search-purchase.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatDividerModule
  ]
})
export class SearchPurchaseComponent {

  form: FormGroup;

  // Card data source
  dataSource = [
    { date: '21/12/2025', bill: 33, vendor: 'jhon h', amount: 4500 },
    { date: '20/12/2025', bill: 22, vendor: 'Rohit m', amount: 500 },
    { date: '21/12/2025', bill: 101, vendor: 'Mangesh panat', amount: 4190 },
    { date: '22/12/2025', bill: 33, vendor: 'Mahesh h', amount: 4500 },
    { date: '12/12/2025', bill: 22, vendor: 'Rohan m', amount: 500 },
    { date: '22/12/2025', bill: 101, vendor: 'Prathmesh Patil', amount: 4190 }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      search: [''],
      startDate: [],
      endDate: []
    });
  }

  goToPurchaseEntry() {
    this.router.navigate(['/purchase-entry']);
  }

  goToPurchasedetails() {
    this.router.navigate(['/purchase-details']);
  }
}
