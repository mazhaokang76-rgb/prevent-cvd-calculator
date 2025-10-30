import type { RiskScores } from '../types';
import { useState, useEffect } from 'react';

interface RiskResultsProps {
  risks: RiskScores;
}

function RiskCard({
  label,
  value,
  period,
}: {
  label: string;
  value: number;
  period: string;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(step * increment, value);
      setDisplayValue(current);

      if (step >= steps) {
        clearInterval(timer);
        setDisplayValue(value);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const getRiskLevel = (risk: number) => {
    if (risk < 5) return { level: '低风险', color: 'text-[#16A34A]' };
    if (risk < 7.5) return { level: '临界风险', color: 'text-[#EAB308]' };
    if (risk < 20) return { level: '中等风险', color: 'text-[#DC2626]' };
    return { level: '高风险', color: 'text-[#DC2626]' };
  };

  const { level, color } = getRiskLevel(value);

  return (
    <div className="rounded-lg border border-neutral-300 bg-neutral-100 p-6">
      <div className="mb-2 text-[14px] text-neutral-700">{period}</div>
      <div className="mb-1 text-[14px] font-medium text-neutral-700">{label}</div>
      <div className={`text-[48px] font-bold leading-[1.1] ${color}`}>
        {displayValue.toFixed(1)}
        <span className="text-[32px]">%</span>
      </div>
      <div className={`mt-2 text-[20px] font-semibold ${color}`}>{level}</div>
    </div>
  );
}

export function RiskResults({ risks }: RiskResultsProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-[20px] font-semibold leading-[1.4] text-neutral-900">
        风险评估结果
      </h2>

      <div className="space-y-4">
        <RiskCard
          label="总心血管疾病（CVD）"
          value={risks.tenYear.totalCVD}
          period="10年风险"
        />
        <RiskCard
          label="动脉粥样硬化性心血管疾病（ASCVD）"
          value={risks.tenYear.ascvd}
          period="10年风险"
        />
        <RiskCard
          label="心力衰竭（HF）"
          value={risks.tenYear.heartFailure}
          period="10年风险"
        />
        <RiskCard
          label="总心血管疾病（CVD）"
          value={risks.thirtyYear.totalCVD}
          period="30年风险"
        />
        <RiskCard
          label="动脉粥样硬化性心血管疾病（ASCVD）"
          value={risks.thirtyYear.ascvd}
          period="30年风险"
        />
        <RiskCard
          label="心力衰竭（HF）"
          value={risks.thirtyYear.heartFailure}
          period="30年风险"
        />
      </div>

      {/* Interpretation Panel */}
      <div className="rounded-lg border-l-4 border-[#0066CC] bg-[#E6F2FF] p-6">
        <h3 className="mb-3 text-[20px] font-semibold text-neutral-900">
          结果解读
        </h3>
        <div className="space-y-3 text-[16px] leading-[1.6] text-neutral-700">
          <p>
            <strong>风险分级：</strong>
          </p>
          <ul className="ml-6 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#16A34A]">●</span>
              <span>
                <strong>低风险</strong>：&lt;5%
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#EAB308]">●</span>
              <span>
                <strong>临界风险</strong>：5-7.5%
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626]">●</span>
              <span>
                <strong>中等风险</strong>：7.5-20%
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626]">●</span>
              <span>
                <strong>高风险</strong>：≥20%
              </span>
            </li>
          </ul>
          <p className="mt-4">
            根据 AHA 2023 PREVENT 方程，该评估结果可用于指导初级预防决策。请结合患者具体情况进行个体化评估。
          </p>
        </div>
      </div>
    </div>
  );
}
