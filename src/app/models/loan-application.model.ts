export interface LoanApplication {
  nombreCompleto: string;
  email: string;
  telefono: string;
  edad: number;
  ingresosMensuales: number;
  gastosMensuales: number;
  montoSolicitado: number;
  plazoMeses: number;
  tipoProducto: 'prestamo' | 'financiamiento' | 'tarjeta-credito' | 'hipoteca';
  historialCrediticio: 'excelente' | 'bueno' | 'regular' | 'malo';
  empleoActual: string;
  tiempoEmpleo: number; // meses
  tieneGarantia: boolean;
  valorGarantia?: number;
}

export interface EvaluationResult {
  aprobado: boolean;
  montoAprobado?: number;
  tasaInteres?: number;
  plazoAprobado?: number;
  razon: string;
  recomendaciones?: string[];
  score: number; // 0-100
}

