import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common'; // <- import CommonModule
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

interface PurchaseItem {
  item: string;
  price: number;
  quantity: number;
  discount: number;
  total: number;
}

@Component({
  standalone: true,
  selector: 'app-purchase-details',
  templateUrl: './purchase-details.html',
  styleUrls: ['./purchase-details.css'],
  imports: [
    CommonModule,          // <- required for currency pipe
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ]
})
export class PurchaseDetailsComponent implements OnInit, AfterViewInit {
  constructor(private router: Router) {

  }
  displayedColumns: string[] = ['item', 'price', 'quantity', 'discount', 'total'];
  dataSource!: MatTableDataSource<PurchaseItem>;

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  purchaseItems: PurchaseItem[] = [
    { item: 'Item A', price: 1000, quantity: 2, discount: 0, total: 2000 },
    { item: 'Item B', price: 500, quantity: 3, discount: 0, total: 1500 },
    { item: 'Item C', price: 345, quantity: 2, discount: 0, total: 690 }
  ];

  ngOnInit() {
    this.dataSource = new MatTableDataSource(this.purchaseItems);
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  goBack() { console.log('Back to list clicked'); }
  print() { console.log('Print clicked'); }
  export() { console.log('Export clicked'); }
  close() { console.log('Close clicked'); }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  goToPurchasesearch() {
    this.router.navigate(['/search-purchase']);
  }
}
