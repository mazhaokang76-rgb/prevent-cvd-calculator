export interface FormData {
  age: string;
  sex: 'male' | 'female';
  sbp: string;
  totalChol: string;
  hdlChol: string;
  onBpMeds: boolean;
  diabetes: boolean;
  currentSmoking: boolean;
  egfr: string;
  bmi: string;
  onStatin: boolean;
}

export interface RiskScores {
  tenYear: {
    totalCVD: number;
    ascvd: number;
    heartFailure: number;
  };
  thirtyYear: {
    totalCVD: number;
    ascvd: number;
    heartFailure: number;
  };
}

export interface CoefficientData {
  model_name: string;
  outcomes: string[];
  coefficients: Record<string, Record<string, number>>;
}
