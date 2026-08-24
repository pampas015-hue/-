import React from 'react';
import { labSafetyRules } from '../data/labRules';
import { 
  ShieldCheck, 
  Glasses, 
  AlertCircle, 
  Trash2, 
  HeartPulse, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const LabRulesView: React.FC = () => {
  const categoryIcons = [Glasses, AlertCircle, Trash2, HeartPulse];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-700" />
          <span>과학실험실 안전 수칙</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          안전하고 유익한 과학 탐구 활동을 위한 고등학교 실험실 표준 행동 요령입니다.
        </p>
      </div>

      {/* 4 Golden Rules Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
          <div className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-sky-700" />
            1. 보안경 상시 착용
          </div>
          <p className="text-[11px] text-sky-700 mt-1">
            시약 튐이나 돌발 비산 사고로부터 눈을 보호하기 위해 실험실 입장 시 필수 착용.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
          <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            2. 후드 내 취급 원칙
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">
            유독 증기나 자극성 가스가 발생하는 시약은 반드시 흄후드를 켜고 내부에서만 개봉.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
          <div className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-700" />
            3. 하수구 방류 금지
          </div>
          <p className="text-[11px] text-rose-700 mt-1">
            모든 반응 잔류액과 폐시약은 지정된 학교 폐액통에 분리 수거하며 싱크대 배출 엄금.
          </p>
        </div>
      </div>

      {/* Detailed Rules Sections */}
      <div className="space-y-5">
        {labSafetyRules.map((section, idx) => {
          const Icon = categoryIcons[idx] || ShieldCheck;
          return (
            <div
              key={idx}
              className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <div className="p-2 rounded-xl bg-slate-100 text-slate-700">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {section.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {section.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1"
                  >
                    <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-700 shrink-0" />
                      {item.rule}
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed pl-3">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
