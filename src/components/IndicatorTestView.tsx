import React, { useState } from 'react';
import { indicatorRules } from '../data/indicators';
import { IndicatorRule } from '../types';
import { 
  TestTube2, 
  HelpCircle, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert,
  Info
} from 'lucide-react';

export const IndicatorTestView: React.FC = () => {
  const [selectedIndicator, setSelectedIndicator] = useState<'BTB' | '메틸오렌지' | '페놀프탈레인'>('BTB');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedResult, setSelectedResult] = useState<IndicatorRule | null>(null);

  const availableColorsForIndicator = {
    'BTB': [
      { name: '노란색', preview: 'bg-yellow-400 text-yellow-950', border: 'border-yellow-400' },
      { name: '초록색', preview: 'bg-emerald-500 text-white', border: 'border-emerald-500' },
      { name: '파란색', preview: 'bg-blue-600 text-white', border: 'border-blue-600' }
    ],
    '메틸오렌지': [
      { name: '붉은색', preview: 'bg-red-500 text-white', border: 'border-red-500' },
      { name: '주황색', preview: 'bg-orange-500 text-white', border: 'border-orange-500' },
      { name: '노란색', preview: 'bg-yellow-400 text-yellow-950', border: 'border-yellow-400' }
    ],
    '페놀프탈레인': [
      { name: '무색 (변화 없음)', preview: 'bg-slate-100 text-slate-700', border: 'border-slate-300' },
      { name: '분홍색 / 붉은색', preview: 'bg-pink-500 text-white', border: 'border-pink-500' }
    ]
  }[selectedIndicator];

  const handleIndicatorChange = (ind: 'BTB' | '메틸오렌지' | '페놀프탈레인') => {
    setSelectedIndicator(ind);
    setSelectedColor('');
    setSelectedResult(null);
  };

  const handleColorSelect = (colorName: string) => {
    setSelectedColor(colorName);
    const rule = indicatorRules.find(
      (r) => r.indicator === selectedIndicator && r.color === colorName
    );
    setSelectedResult(rule || null);
  };

  return (
    <div className="p-6 sm:p-7 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-6 text-left">
      {/* Title */}
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <TestTube2 className="w-5 h-5 text-emerald-700" />
          <span>지시약 반응 액성(pH) 확인 도우미</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          미지의 수용액에 지시약을 떨어뜨렸을 때 나타나는 변색을 선택하여 개략적인 액성을 추정합니다.
        </p>
      </div>

      {/* 1. Select Indicator */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700">
          1단계: 사용한 지시약 선택
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['BTB', '메틸오렌지', '페놀프탈레인'] as const).map((ind) => (
            <button
              key={ind}
              onClick={() => handleIndicatorChange(ind)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                selectedIndicator === ind
                  ? 'bg-sky-900 text-white border-sky-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Select Observed Color */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700">
          2단계: 관찰된 용액 색상 선택 ({selectedIndicator})
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {availableColorsForIndicator.map((c) => {
            const isSelected = selectedColor === c.name;
            return (
              <button
                key={c.name}
                onClick={() => handleColorSelect(c.name)}
                className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'ring-2 ring-sky-600 border-sky-600 bg-sky-50/50 shadow-xs font-bold'
                    : 'border-slate-200 hover:bg-slate-50 font-medium'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-4 h-4 rounded-full ${c.preview} border ${c.border} shrink-0`} />
                  <span className="text-xs text-slate-800">{c.name}</span>
                </div>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-sky-700" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Result Section (Strict prompt requirements) */}
      {selectedResult && (
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              액성 판정 결과
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
              {selectedResult.pHRange}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl font-bold text-sm ${
              selectedResult.interpretation === '산성 가능성'
                ? 'bg-rose-100 text-rose-800'
                : selectedResult.interpretation === '염기성 가능성'
                ? 'bg-sky-100 text-sky-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}>
              {selectedResult.interpretation}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {selectedResult.description}
            </p>
          </div>

          {/* Mandatory Safety Notice (Section 11) */}
          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-300 text-amber-950 space-y-1.5">
            <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              액성 확인 결과 안내 (필독)
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              이 결과만으로 정확한 물질이나 폐액 분류를 결정할 수 없습니다. 
              지시약 색상만으로 폐산, 폐염기, 무기계로 임의 분류하여 폐기하는 것은 위험하므로, 
              <strong>반드시 담당 선생님께 문의</strong>하세요.
            </p>
          </div>
        </div>
      )}

      {/* Summary Reference Table */}
      <div className="pt-2">
        <details className="text-xs text-slate-500 group">
          <summary className="cursor-pointer font-semibold text-sky-800 hover:underline flex items-center gap-1">
            <Info className="w-3.5 h-3.5" />
            주요 지시약 변색 범위 참고표 보기
          </summary>
          <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="p-2 bg-white rounded border border-slate-200">
                <strong>BTB 용액</strong>
                <p className="text-slate-600 mt-0.5">황(산성) - 녹(중성) - 청(염기)</p>
                <p className="text-[10px] text-slate-400">pH 6.0 ~ 7.6</p>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <strong>메틸오렌지</strong>
                <p className="text-slate-600 mt-0.5">적(산성) - 주황 - 황(중·염기)</p>
                <p className="text-[10px] text-slate-400">pH 3.1 ~ 4.4</p>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <strong>페놀프탈레인</strong>
                <p className="text-slate-600 mt-0.5">무색(산·중성) - 분홍/적(염기)</p>
                <p className="text-[10px] text-slate-400">pH 8.3 ~ 10.0</p>
              </div>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};
