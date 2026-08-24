import React from 'react';
import { DisposalCategory } from '../types';
import { AlertCircle, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

interface DisposalBadgeProps {
  category: DisposalCategory;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const DisposalBadge: React.FC<DisposalBadgeProps> = ({
  category,
  size = 'md',
  showLabel = false
}) => {
  // Styles strictly aligned with design guidelines:
  // 폐산: red accent
  // 폐염기: blue accent
  // 무기계: green accent
  // 확인 필요: yellow/amber accent
  const config = {
    '폐산': {
      bg: 'bg-rose-50',
      border: 'border-rose-300',
      text: 'text-rose-700',
      badgeBg: 'bg-rose-100',
      icon: AlertTriangle,
      desc: '산성 폐액 전용 수거함 (염산, 황산, 질산 등)'
    },
    '폐염기': {
      bg: 'bg-sky-50',
      border: 'border-sky-300',
      text: 'text-sky-700',
      badgeBg: 'bg-sky-100',
      icon: AlertCircle,
      desc: '염기성 폐액 전용 수거함 (수산화나트륨, 암모니아수 등)'
    },
    '무기계': {
      bg: 'bg-emerald-50',
      border: 'border-emerald-300',
      text: 'text-emerald-700',
      badgeBg: 'bg-emerald-100',
      icon: CheckCircle2,
      desc: '무기염류 및 중금속 폐액 수거함 (황산구리, 염화나트륨 등)'
    },
    '확인 필요': {
      bg: 'bg-amber-50',
      border: 'border-amber-300',
      text: 'text-amber-700',
      badgeBg: 'bg-amber-100',
      icon: HelpCircle,
      desc: '학교 규정 확인 필요 (유기용매, 복합 혼합물 등 교사 문의)'
    }
  }[category] || {
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    text: 'text-slate-700',
    badgeBg: 'bg-slate-100',
    icon: HelpCircle,
    desc: '분류 미지정'
  };

  const Icon = config.icon;

  if (size === 'lg') {
    return (
      <div className={`rounded-xl border ${config.border} ${config.bg} p-4 text-left transition-colors`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg ${config.badgeBg} ${config.text}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                학교 폐액 분류
              </div>
              <div className={`text-xl font-bold ${config.text}`}>
                {category}
              </div>
            </div>
          </div>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${config.badgeBg} ${config.text} border ${config.border}`}>
            {category === '확인 필요' ? '담당 교사 문의' : '학교 등록 기준'}
          </span>
        </div>
        <p className="mt-2.5 text-xs text-slate-600 border-t border-slate-200/60 pt-2 leading-relaxed">
          {config.desc}
        </p>
      </div>
    );
  }

  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold border ${config.border} ${config.bg} ${config.text}`}>
        <Icon className="w-3.5 h-3.5" />
        <span>{category}</span>
      </span>
    );
  }

  return (
    <div className="inline-flex flex-col">
      {showLabel && (
        <span className="text-[11px] font-medium text-slate-500 mb-1">
          학교 폐액 분류
        </span>
      )}
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold border ${config.border} ${config.bg} ${config.text}`}>
        <Icon className="w-4 h-4" />
        <span>{category}</span>
      </span>
    </div>
  );
};
