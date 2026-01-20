import { Routes } from '@angular/router';
import { PurchaseEntryComponent } from './purchase-entry/purchase-entry';
import { SearchPurchaseComponent } from './search-purchase/search-purchase';
import { PurchaseDetailsComponent } from './purchase-details/purchase-details';

export const routes: Routes = [

    { path: '', redirectTo: 'search-purchase', pathMatch: 'full' },

    { path: 'search-purchase', component: SearchPurchaseComponent },

    { path: 'purchase-entry', component: PurchaseEntryComponent },

    { path: 'purchase-details', component: PurchaseDetailsComponent }

];
