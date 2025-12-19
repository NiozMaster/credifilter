import { Routes } from '@angular/router';
import { LoanApplicationComponent } from './components/loan-application/loan-application.component';
import { LoanResultComponent } from './components/loan-result/loan-result.component';

export const routes: Routes = [
  { path: '', redirectTo: '/solicitud', pathMatch: 'full' },
  { path: 'solicitud', component: LoanApplicationComponent },
  { path: 'resultado', component: LoanResultComponent }
];

