import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard.component';
import { Catalog } from './components/catalog/catalog.component';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'catalog', component: Catalog },
  { path: '**', redirectTo: '' }
];
