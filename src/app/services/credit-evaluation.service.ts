import { Injectable } from '@angular/core';
import { LoanApplication, EvaluationResult } from '../models/loan-application.model';

@Injectable({
  providedIn: 'root'
})
export class CreditEvaluationService {

  evaluateApplication(application: LoanApplication): EvaluationResult {
    let score = 0;
    const razones: string[] = [];
    const recomendaciones: string[] = [];

    // Evaluación de edad (0-10 puntos)
    if (application.edad >= 25 && application.edad <= 65) {
      score += 10;
    } else if (application.edad >= 18 && application.edad < 25) {
      score += 5;
      razones.push('Edad menor a 25 años');
    } else if (application.edad > 65) {
      score += 3;
      razones.push('Edad mayor a 65 años');
    }

    // Evaluación de ingresos vs gastos (0-25 puntos)
    const capacidadPago = application.ingresosMensuales - application.gastosMensuales;
    const ratioGastos = (application.gastosMensuales / application.ingresosMensuales) * 100;
    
    if (ratioGastos < 30) {
      score += 25;
    } else if (ratioGastos < 50) {
      score += 15;
    } else if (ratioGastos < 70) {
      score += 8;
      razones.push('Gastos representan más del 50% de ingresos');
    } else {
      score += 2;
      razones.push('Gastos representan más del 70% de ingresos');
      recomendaciones.push('Reducir gastos mensuales para mejorar elegibilidad');
    }

    // Evaluación de capacidad de pago mensual (0-20 puntos)
    const pagoMensualEstimado = application.montoSolicitado / application.plazoMeses;
    const ratioPago = (pagoMensualEstimado / capacidadPago) * 100;
    
    if (ratioPago < 30 && capacidadPago > 0) {
      score += 20;
    } else if (ratioPago < 50 && capacidadPago > 0) {
      score += 12;
    } else if (ratioPago < 70 && capacidadPago > 0) {
      score += 6;
      razones.push('Pago mensual representa más del 50% de capacidad disponible');
    } else {
      score += 1;
      razones.push('Pago mensual excede capacidad de pago');
      recomendaciones.push('Considerar un plazo más largo o monto menor');
    }

    // Evaluación de historial crediticio (0-25 puntos)
    switch (application.historialCrediticio) {
      case 'excelente':
        score += 25;
        break;
      case 'bueno':
        score += 18;
        break;
      case 'regular':
        score += 10;
        razones.push('Historial crediticio regular');
        recomendaciones.push('Mejorar historial de pagos');
        break;
      case 'malo':
        score += 2;
        razones.push('Historial crediticio deficiente');
        recomendaciones.push('Reconstruir historial crediticio antes de solicitar');
        break;
    }

    // Evaluación de estabilidad laboral (0-10 puntos)
    if (application.tiempoEmpleo >= 24) {
      score += 10;
    } else if (application.tiempoEmpleo >= 12) {
      score += 7;
    } else if (application.tiempoEmpleo >= 6) {
      score += 4;
      razones.push('Tiempo en empleo actual menor a 12 meses');
    } else {
      score += 1;
      razones.push('Tiempo en empleo actual menor a 6 meses');
      recomendaciones.push('Estabilizar situación laboral');
    }

    // Evaluación de garantía (0-10 puntos)
    if (application.tieneGarantia && application.valorGarantia) {
      const ratioGarantia = (application.valorGarantia / application.montoSolicitado) * 100;
      if (ratioGarantia >= 100) {
        score += 10;
      } else if (ratioGarantia >= 70) {
        score += 7;
      } else if (ratioGarantia >= 50) {
        score += 4;
      } else {
        score += 2;
        razones.push('Valor de garantía insuficiente');
      }
    } else {
      razones.push('No se proporcionó garantía');
      recomendaciones.push('Considerar ofrecer una garantía para mejorar aprobación');
    }

    // Decisión final
    const aprobado = score >= 60;
    let montoAprobado = 0;
    let tasaInteres = 0;
    let plazoAprobado = application.plazoMeses;

    if (aprobado) {
      // Ajustar monto según score
      if (score >= 85) {
        montoAprobado = application.montoSolicitado;
        tasaInteres = 8.5;
      } else if (score >= 75) {
        montoAprobado = application.montoSolicitado * 0.9;
        tasaInteres = 10.5;
      } else if (score >= 60) {
        montoAprobado = application.montoSolicitado * 0.75;
        tasaInteres = 12.5;
      }

      // Ajustar plazo si es necesario
      if (montoAprobado < application.montoSolicitado) {
        plazoAprobado = Math.ceil((application.montoSolicitado / montoAprobado) * application.plazoMeses);
      }
    }

    const razonPrincipal = razones.length > 0 
      ? razones.join('. ') 
      : (aprobado ? 'Solicitud cumple con los criterios de evaluación' : 'Score insuficiente para aprobación');

    return {
      aprobado,
      montoAprobado: aprobado ? montoAprobado : undefined,
      tasaInteres: aprobado ? tasaInteres : undefined,
      plazoAprobado: aprobado ? plazoAprobado : undefined,
      razon: razonPrincipal,
      recomendaciones: recomendaciones.length > 0 ? recomendaciones : undefined,
      score: Math.round(score)
    };
  }
}

