import type { FormData, RiskScores, CoefficientData } from '../types';

let coefficients10yr: CoefficientData | null = null;
let coefficients30yr: CoefficientData | null = null;

async function loadCoefficients() {
  if (!coefficients10yr) {
    const response = await fetch('/data/prevent_base_10yr_structured.json');
    coefficients10yr = await response.json();
  }
  if (!coefficients30yr) {
    const response = await fetch('/data/prevent_base_30yr_structured.json');
    coefficients30yr = await response.json();
  }
}

interface TransformedVariables {
  age_t: number;
  age_squared: number;
  non_hdl_t: number;
  hdl_t: number;
  sbp_lt_110: number;
  sbp_gte_110: number;
  bmi_lt_30: number;
  bmi_gte_30: number;
  egfr_lt_60: number;
  egfr_gte_60: number;
  age_nonhdl: number;
  age_hdl: number;
  age_sbp: number;
  age_diabetes: number;
  age_smoking: number;
  age_bmi: number;
  age_egfr: number;
  treated_sbp: number;
  treated_nonhdl: number;
}

function transformVariables(formData: FormData): TransformedVariables {
  const age = parseFloat(formData.age);
  const sbp = parseFloat(formData.sbp);
  const egfr = parseFloat(formData.egfr);
  const bmi = parseFloat(formData.bmi);

  // Convert cholesterol from mg/dL to mmol/L
  const totalChol = parseFloat(formData.totalChol) / 38.67;
  const hdlChol = parseFloat(formData.hdlChol) / 38.67;

  // Calculate non-HDL cholesterol
  const nonHdlChol = totalChol - hdlChol;

  // Age transformation
  const age_t = (age - 55) / 10;
  const age_squared = age_t * age_t;

  // Lipid transformations
  const non_hdl_t = nonHdlChol - 3.5;
  const hdl_t = (hdlChol - 1.3) / 0.3;

  // SBP splines
  const sbp_lt_110 = (Math.min(sbp, 110) - 110) / 20;
  const sbp_gte_110 = (Math.max(sbp, 110) - 130) / 20;

  // BMI splines
  const bmi_lt_30 = (Math.min(bmi, 30) - 25) / 5;
  const bmi_gte_30 = (Math.max(bmi, 30) - 30) / 5;

  // eGFR splines (note: per -15 ml, meaning per decrease)
  const egfr_lt_60 = (Math.min(egfr, 60) - 60) / -15;
  const egfr_gte_60 = (Math.max(egfr, 60) - 90) / -15;

  // Interaction terms
  const age_nonhdl = age_t * non_hdl_t;
  const age_hdl = age_t * hdl_t;
  const age_sbp = age_t * sbp_gte_110;
  const age_diabetes = age_t * (formData.diabetes ? 1 : 0);
  const age_smoking = age_t * (formData.currentSmoking ? 1 : 0);
  const age_bmi = age_t * bmi_gte_30;
  const age_egfr = age_t * egfr_lt_60;

  // Treatment adjustment terms
  const treated_sbp = (formData.onBpMeds ? 1 : 0) * sbp_gte_110;
  const treated_nonhdl = (formData.onStatin ? 1 : 0) * non_hdl_t;

  return {
    age_t,
    age_squared,
    non_hdl_t,
    hdl_t,
    sbp_lt_110,
    sbp_gte_110,
    bmi_lt_30,
    bmi_gte_30,
    egfr_lt_60,
    egfr_gte_60,
    age_nonhdl,
    age_hdl,
    age_sbp,
    age_diabetes,
    age_smoking,
    age_bmi,
    age_egfr,
    treated_sbp,
    treated_nonhdl,
  };
}

function calculateLogOdds(
  vars: TransformedVariables,
  formData: FormData,
  coeffs: Record<string, number>,
  is30yr: boolean = false
): number {
  let logOdds = coeffs['Constant'];

  // Age terms
  logOdds += coeffs['Age, per 10 years'] * vars.age_t || coeffs['Age, 10 years'] * vars.age_t;
  
  if (is30yr && coeffs['Age squared']) {
    logOdds += coeffs['Age squared'] * vars.age_squared;
  }

  // Lipids
  logOdds += coeffs['non-HDL-C per 1 mmol/L'] * vars.non_hdl_t;
  logOdds += coeffs['HDL-C per 0.3 mmol/L'] * vars.hdl_t;

  // Blood pressure
  logOdds += coeffs['SBP <110 per 20 mmHg'] * vars.sbp_lt_110;
  logOdds += coeffs['SBP ≥110 per 20 mmHg'] * vars.sbp_gte_110;

  // Risk factors
  logOdds += coeffs['Diabetes'] * (formData.diabetes ? 1 : 0);
  logOdds += coeffs['Current smoking'] * (formData.currentSmoking ? 1 : 0);

  // BMI
  logOdds += coeffs['BMI <30, per 5 kg/m2'] * vars.bmi_lt_30;
  logOdds += coeffs['BMI 30+, per 5 kg/m2'] * vars.bmi_gte_30;

  // eGFR
  logOdds += coeffs['eGFR <60, per -15 ml'] * vars.egfr_lt_60;
  logOdds += coeffs['eGFR 60+, per -15 ml'] * vars.egfr_gte_60;

  // Medications
  logOdds += coeffs['Anti-hypertensive use'] * (formData.onBpMeds ? 1 : 0);
  logOdds += coeffs['Statin use'] * (formData.onStatin ? 1 : 0);

  // Treatment adjustments
  logOdds += coeffs['Treated SBP ≥110 mm Hg per 20 mm Hg'] * vars.treated_sbp;
  logOdds += coeffs['Treated non-HDL-C'] * vars.treated_nonhdl;

  // Interaction terms
  logOdds += coeffs['Age per 10yr * non-HDL-C per 1 mmol/L'] * vars.age_nonhdl;
  logOdds += coeffs['Age per 10yr * HDL-C per 1 mml/L'] * vars.age_hdl;
  logOdds += coeffs['Age per 10yr * SBP ≥110 mm Hg per 20 mmHg'] * vars.age_sbp;
  logOdds += coeffs['Age per 10yr * diabetes'] * vars.age_diabetes;
  logOdds += coeffs['Age per 10yr * current smoking'] * vars.age_smoking;
  logOdds += coeffs['Age per 10yr * BMI 30+ per 5 kg/m2'] * vars.age_bmi;
  logOdds += coeffs['Age per 10yr * eGFR <60, per -15 ml'] * vars.age_egfr;

  return logOdds;
}

function logOddsToRisk(logOdds: number): number {
  const expLogOdds = Math.exp(logOdds);
  const risk = expLogOdds / (1 + expLogOdds);
  return risk * 100; // Convert to percentage
}

export async function calculateRisks(formData: FormData): Promise<RiskScores> {
  await loadCoefficients();

  if (!coefficients10yr || !coefficients30yr) {
    throw new Error('无法加载系数数据');
  }

  const vars = transformVariables(formData);

  const sexPrefix = formData.sex === 'male' ? 'male' : 'female';

  // 10-year risks
  const cvd10Key = `${sexPrefix}_total_cvd`;
  const ascvd10Key = `${sexPrefix}_ascvd`;
  const hf10Key = `${sexPrefix}_heart_failure`;

  const cvd10LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients10yr.coefficients[cvd10Key],
    false
  );
  const ascvd10LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients10yr.coefficients[ascvd10Key],
    false
  );
  const hf10LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients10yr.coefficients[hf10Key],
    false
  );

  // 30-year risks
  const cvd30LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients30yr.coefficients[cvd10Key],
    true
  );
  const ascvd30LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients30yr.coefficients[ascvd10Key],
    true
  );
  const hf30LogOdds = calculateLogOdds(
    vars,
    formData,
    coefficients30yr.coefficients[hf10Key],
    true
  );

  return {
    tenYear: {
      totalCVD: logOddsToRisk(cvd10LogOdds),
      ascvd: logOddsToRisk(ascvd10LogOdds),
      heartFailure: logOddsToRisk(hf10LogOdds),
    },
    thirtyYear: {
      totalCVD: logOddsToRisk(cvd30LogOdds),
      ascvd: logOddsToRisk(ascvd30LogOdds),
      heartFailure: logOddsToRisk(hf30LogOdds),
    },
  };
}
