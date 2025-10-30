import { useState } from 'react';
import { FormInput } from './FormInput';
import { RiskResults } from './RiskResults';
import { calculateRisks } from '../utils/riskCalculations';
import type { FormData, RiskScores } from '../types';

export function PreventCalculator() {
  const [formData, setFormData] = useState<FormData>({
    age: '',
    sex: 'male',
    sbp: '',
    totalChol: '',
    hdlChol: '',
    onBpMeds: false,
    diabetes: false,
    currentSmoking: false,
    egfr: '',
    bmi: '',
    onStatin: false,
  });

  const [riskScores, setRiskScores] = useState<RiskScores | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    const age = parseFloat(formData.age);
    if (!formData.age || age < 30 || age > 79) {
      newErrors.age = '年龄必须在 30-79 岁之间';
    }

    const sbp = parseFloat(formData.sbp);
    if (!formData.sbp || sbp < 90 || sbp > 200) {
      newErrors.sbp = '收缩压必须在 90-200 mmHg 之间';
    }

    const totalChol = parseFloat(formData.totalChol);
    if (!formData.totalChol || totalChol < 130 || totalChol > 320) {
      newErrors.totalChol = '总胆固醇必须在 130-320 mg/dL 之间';
    }

    const hdlChol = parseFloat(formData.hdlChol);
    if (!formData.hdlChol || hdlChol < 20 || hdlChol > 100) {
      newErrors.hdlChol = 'HDL 胆固醇必须在 20-100 mg/dL 之间';
    }

    const egfr = parseFloat(formData.egfr);
    if (!formData.egfr || egfr < 15 || egfr > 140) {
      newErrors.egfr = 'eGFR 必须在 15-140 ml/min/1.73m² 之间';
    }

    const bmi = parseFloat(formData.bmi);
    if (!formData.bmi || bmi < 18.5 || bmi > 39.9) {
      newErrors.bmi = 'BMI 必须在 18.5-39.9 kg/m² 之间';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const risks = await calculateRisks(formData);
      setRiskScores(risks);
    } catch (error) {
      console.error('计算风险时出错:', error);
      alert('计算风险时出错，请稍后重试');
    }
  };

  const handleReset = () => {
    setFormData({
      age: '',
      sex: 'male',
      sbp: '',
      totalChol: '',
      hdlChol: '',
      onBpMeds: false,
      diabetes: false,
      currentSmoking: false,
      egfr: '',
      bmi: '',
      onStatin: false,
    });
    setRiskScores(null);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Logo - Fixed Top Right */}
      <div className="fixed right-8 top-8 z-50">
        <img 
          src="/images/logo.png" 
          alt="Logo" 
          className="h-32 w-auto object-contain"
        />
      </div>

      {/* Header */}
      <header className="border-b border-neutral-300 px-8 py-12">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="text-[28px] font-semibold leading-[1.3] text-neutral-900">
            PREVENT 心血管风险预测计算器
          </h1>
          <p className="mt-3 text-[14px] leading-[1.5] text-neutral-700">
            基于 AHA 2023 年 PREVENT 方程，评估 10 年和 30 年心血管疾病风险
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1200px] px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <FormInput
              formData={formData}
              setFormData={setFormData}
              errors={errors}
            />

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              <button
                onClick={handleCalculate}
                className="h-14 min-w-[200px] rounded bg-[#0066CC] px-12 text-[16px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#004C99] active:translate-y-0 active:opacity-90"
              >
                计算风险
              </button>
              <button
                onClick={handleReset}
                className="h-14 rounded border border-neutral-300 bg-transparent px-12 text-[16px] text-neutral-700 transition-colors duration-200 hover:bg-neutral-100"
              >
                重置表单
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-1">
            {riskScores && <RiskResults risks={riskScores} />}
          </div>
        </div>

        {/* Full Width Results on Mobile */}
        {riskScores && (
          <div className="mt-8 lg:hidden">
            <RiskResults risks={riskScores} />
          </div>
        )}
      </main>

      {/* Footer / Disclaimer */}
      <footer className="mt-16 border-t border-neutral-300 bg-neutral-50 px-8 py-6">
        <div className="mx-auto max-w-[1200px] flex items-center justify-center gap-2 text-center">
          <svg
            className="h-4 w-4 text-neutral-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <path strokeWidth="2" d="M12 8v4m0 4h.01" />
          </svg>
          <p className="text-[12px] leading-[1.4] text-neutral-700">
            本计算器仅供医学专业人员参考，不能替代临床判断。风险评估结果应结合患者具体情况和临床经验综合分析。
          </p>
        </div>
      </footer>
    </div>
  );
}
