import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreditEvaluationService } from '../../services/credit-evaluation.service';
import { LoanApplication, EvaluationResult } from '../../models/loan-application.model';

@Component({
  selector: 'app-loan-application',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-application.component.html',
  styleUrls: ['./loan-application.component.css']
})
export class LoanApplicationComponent {
  application: LoanApplication = {
    nombreCompleto: '',
    email: '',
    telefono: '',
    edad: 25,
    ingresosMensuales: 0,
    gastosMensuales: 0,
    montoSolicitado: 0,
    plazoMeses: 12,
    tipoProducto: 'prestamo',
    historialCrediticio: 'bueno',
    empleoActual: '',
    tiempoEmpleo: 12,
    tieneGarantia: false,
    valorGarantia: 0
  };

  submitted = false;
  loading = false;

  constructor(
    private creditService: CreditEvaluationService,
    private router: Router
  ) {}

  onSubmit() {
    this.submitted = true;
    
    if (this.isFormValid()) {
      this.loading = true;
      
      // Simular delay de evaluación
      setTimeout(() => {
        const result = this.creditService.evaluateApplication(this.application);
        
        // Guardar resultado en sessionStorage para mostrarlo en la página de resultados
        sessionStorage.setItem('evaluationResult', JSON.stringify(result));
        sessionStorage.setItem('application', JSON.stringify(this.application));
        
        this.router.navigate(['/resultado']);
        this.loading = false;
      }, 1500);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.application.nombreCompleto &&
      this.application.email &&
      this.application.telefono &&
      this.application.edad >= 18 &&
      this.application.ingresosMensuales > 0 &&
      this.application.gastosMensuales >= 0 &&
      this.application.montoSolicitado > 0 &&
      this.application.plazoMeses > 0 &&
      this.application.empleoActual &&
      this.application.tiempoEmpleo >= 0 &&
      (!this.application.tieneGarantia || (this.application.valorGarantia && this.application.valorGarantia > 0))
    );
  }

  getErrorMessage(field: string): string {
    if (!this.submitted) return '';
    
    switch (field) {
      case 'nombreCompleto':
        return !this.application.nombreCompleto ? 'El nombre es requerido' : '';
      case 'email':
        return !this.application.email ? 'El email es requerido' : 
               !this.isValidEmail(this.application.email) ? 'Email inválido' : '';
      case 'telefono':
        return !this.application.telefono ? 'El teléfono es requerido' : '';
      case 'edad':
        return this.application.edad < 18 ? 'Debe ser mayor de 18 años' : '';
      case 'ingresosMensuales':
        return this.application.ingresosMensuales <= 0 ? 'Los ingresos deben ser mayores a 0' : '';
      case 'gastosMensuales':
        return this.application.gastosMensuales < 0 ? 'Los gastos no pueden ser negativos' : '';
      case 'montoSolicitado':
        return this.application.montoSolicitado <= 0 ? 'El monto debe ser mayor a 0' : '';
      case 'plazoMeses':
        return this.application.plazoMeses <= 0 ? 'El plazo debe ser mayor a 0' : '';
      case 'empleoActual':
        return !this.application.empleoActual ? 'El empleo actual es requerido' : '';
      case 'valorGarantia':
        return this.application.tieneGarantia && (!this.application.valorGarantia || this.application.valorGarantia <= 0) 
          ? 'El valor de la garantía es requerido' : '';
      default:
        return '';
    }
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  get capacidadPago(): number {
    return this.application.ingresosMensuales - this.application.gastosMensuales;
  }

  get pagoMensualEstimado(): number {
    if (this.application.plazoMeses > 0) {
      return this.application.montoSolicitado / this.application.plazoMeses;
    }
    return 0;
  }
}

