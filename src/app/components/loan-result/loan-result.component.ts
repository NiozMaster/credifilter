import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EvaluationResult, LoanApplication } from '../../models/loan-application.model';

@Component({
  selector: 'app-loan-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loan-result.component.html',
  styleUrls: ['./loan-result.component.css']
})
export class LoanResultComponent implements OnInit {
  result: EvaluationResult | null = null;
  application: LoanApplication | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    const resultData = sessionStorage.getItem('evaluationResult');
    const applicationData = sessionStorage.getItem('application');

    if (resultData && applicationData) {
      this.result = JSON.parse(resultData);
      this.application = JSON.parse(applicationData);
    } else {
      // Si no hay datos, redirigir al formulario
      this.router.navigate(['/solicitud']);
    }
  }

  nuevaSolicitud() {
    sessionStorage.removeItem('evaluationResult');
    sessionStorage.removeItem('application');
    this.router.navigate(['/solicitud']);
  }

  getScoreColor(): string {
    if (!this.result) return '#6c757d';
    
    if (this.result.score >= 80) return '#28a745';
    if (this.result.score >= 60) return '#ffc107';
    return '#dc3545';
  }

  getScoreLabel(): string {
    if (!this.result) return '';
    
    if (this.result.score >= 80) return 'Excelente';
    if (this.result.score >= 60) return 'Aceptable';
    return 'Bajo';
  }

  getProductoLabel(tipo: string): string {
    const labels: { [key: string]: string } = {
      'prestamo': 'Préstamo Personal',
      'financiamiento': 'Financiamiento',
      'tarjeta-credito': 'Tarjeta de Crédito',
      'hipoteca': 'Hipoteca'
    };
    return labels[tipo] || tipo;
  }
}

