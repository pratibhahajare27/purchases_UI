import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchPurchase } from './search-purchase';

describe('SearchPurchase', () => {
  let component: SearchPurchase;
  let fixture: ComponentFixture<SearchPurchase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchPurchase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchPurchase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
