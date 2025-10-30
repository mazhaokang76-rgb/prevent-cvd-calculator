import type { FormData } from '../types';

interface FormInputProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
  errors: Record<string, string>;
}

export function FormInput({ formData, setFormData, errors }: FormInputProps) {
  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-[20px] font-semibold leading-[1.4] text-neutral-900">
        风险因素输入
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Age */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            年龄 <span className="text-[#DC2626]">*</span>
          </label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => handleChange('age', e.target.value)}
            placeholder="30-79 岁"
            className={`mt-2 h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
              errors.age ? 'border-[#DC2626]' : 'border-neutral-300'
            }`}
          />
          {errors.age && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.age}</p>
          )}
        </div>

        {/* Sex */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            性别 <span className="text-[#DC2626]">*</span>
          </label>
          <div className="mt-2 flex gap-6">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                value="male"
                checked={formData.sex === 'male'}
                onChange={(e) => handleChange('sex', e.target.value)}
                className="h-5 w-5 cursor-pointer border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
              />
              <span className="text-[16px] text-neutral-900">男性</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                value="female"
                checked={formData.sex === 'female'}
                onChange={(e) => handleChange('sex', e.target.value)}
                className="h-5 w-5 cursor-pointer border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
              />
              <span className="text-[16px] text-neutral-900">女性</span>
            </label>
          </div>
        </div>

        {/* SBP */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            收缩压 <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type="number"
              value={formData.sbp}
              onChange={(e) => handleChange('sbp', e.target.value)}
              min="90"
              max="200"
              placeholder="90-200"
              className={`h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
                errors.sbp ? 'border-[#DC2626]' : 'border-neutral-300'
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">
              mmHg
            </span>
          </div>
          {errors.sbp && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.sbp}</p>
          )}
        </div>

        {/* Total Cholesterol */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            总胆固醇 <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type="number"
              step="1"
              value={formData.totalChol}
              onChange={(e) => handleChange('totalChol', e.target.value)}
              min="130"
              max="320"
              placeholder="130-320"
              className={`h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
                errors.totalChol ? 'border-[#DC2626]' : 'border-neutral-300'
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">
              mg/dL
            </span>
          </div>
          {errors.totalChol && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.totalChol}</p>
          )}
        </div>

        {/* HDL Cholesterol */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            HDL 胆固醇 <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type="number"
              step="1"
              value={formData.hdlChol}
              onChange={(e) => handleChange('hdlChol', e.target.value)}
              min="20"
              max="100"
              placeholder="20-100"
              className={`h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
                errors.hdlChol ? 'border-[#DC2626]' : 'border-neutral-300'
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">
              mg/dL
            </span>
          </div>
          {errors.hdlChol && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.hdlChol}</p>
          )}
        </div>

        {/* eGFR */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            eGFR <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type="number"
              value={formData.egfr}
              onChange={(e) => handleChange('egfr', e.target.value)}
              min="15"
              max="140"
              placeholder="15-140"
              className={`h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
                errors.egfr ? 'border-[#DC2626]' : 'border-neutral-300'
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">
              ml/min/1.73m²
            </span>
          </div>
          {errors.egfr && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.egfr}</p>
          )}
        </div>

        {/* BMI */}
        <div>
          <label className="block text-[16px] font-semibold text-neutral-900">
            BMI <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              type="number"
              step="0.1"
              value={formData.bmi}
              onChange={(e) => handleChange('bmi', e.target.value)}
              min="18.5"
              max="39.9"
              placeholder="18.5-39.9"
              className={`h-12 w-full rounded border px-4 text-[16px] text-neutral-900 transition-all duration-200 focus:border-[#0066CC] focus:border-2 focus:outline-none focus:ring-4 focus:ring-[#0066CC]/10 ${
                errors.bmi ? 'border-[#DC2626]' : 'border-neutral-300'
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-neutral-500">
              kg/m²
            </span>
          </div>
          {errors.bmi && (
            <p className="mt-1 text-[14px] text-[#DC2626]">{errors.bmi}</p>
          )}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-4 rounded-sm border border-neutral-300 bg-neutral-50 p-6">
        <h3 className="text-[16px] font-semibold text-neutral-900">
          其他风险因素
        </h3>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={formData.onBpMeds}
            onChange={(e) => handleChange('onBpMeds', e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
          />
          <span className="text-[16px] text-neutral-900">使用降压药</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={formData.diabetes}
            onChange={(e) => handleChange('diabetes', e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
          />
          <span className="text-[16px] text-neutral-900">糖尿病</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={formData.currentSmoking}
            onChange={(e) => handleChange('currentSmoking', e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
          />
          <span className="text-[16px] text-neutral-900">当前吸烟</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={formData.onStatin}
            onChange={(e) => handleChange('onStatin', e.target.checked)}
            className="h-5 w-5 cursor-pointer rounded border-2 border-neutral-300 text-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/20"
          />
          <span className="text-[16px] text-neutral-900">使用他汀类药物</span>
        </label>
      </div>
    </div>
  );
}
