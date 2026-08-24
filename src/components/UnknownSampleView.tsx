import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { IndicatorTestView } from './IndicatorTestView';
import { 
  HelpCircle, 
  Search, 
  AlertTriangle, 
  TestTube2, 
  ArrowRight, 
  ShieldAlert,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

interface UnknownSampleViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

type StepChoice = 'initial' | 'known' | 'unknown' | 'mixture';

export const UnknownSampleView: React.FC<UnknownSampleViewProps> = ({ setActiveTab }) => {
  const [choice, setChoice] = useState<StepChoice>('initial');

  const handleReset = () => {
    setChoice('initial');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-emerald-700" />
          <span>미확인 시료 안전 가이드</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          라벨이 손상되었거나 성분을 모르는 미지의 시료를 안전하게 취급하고 확인하는 절차입니다.
        </p>
      </div>

      {/* Decision Card */}
      {choice === 'initial' && (
        <div className="p-6 sm:p-8 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              1단계 성분 확인
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              물질의 성분을 알고 있나요?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              시료병의 라벨이나 실험 과정 기록을 바탕으로 현재 상태를 선택해주세요.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            {/* 1. 알고 있음 */}
            <button
              onClick={() => setChoice('known')}
              className="p-5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-left transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center mb-3">
                  <Search className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-slate-900 group-hover:text-sky-900">
                  알고 있음
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  단일 시약의 이름을 알고 있거나 라벨 판독이 가능함
                </p>
              </div>
              <div className="mt-4 text-xs font-semibold text-sky-700 flex items-center gap-1">
                <span>시약 검색으로 이동</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* 2. 모름 */}
            <button
              onClick={() => setChoice('unknown')}
              className="p-5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-left transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
                  <TestTube2 className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-slate-900 group-hover:text-emerald-900">
                  모름
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  라벨이 없거나 어떤 시약인지 전혀 알 수 없음
                </p>
              </div>
              <div className="mt-4 text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <span>지시약 테스트 도우미</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* 3. 혼합물 */}
            <button
              onClick={() => setChoice('mixture')}
              className="p-5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-left transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-slate-900 group-hover:text-amber-900">
                  혼합물
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  2가지 이상의 시약이 섞인 반응 후 잔류물 또는 폐액
                </p>
              </div>
              <div className="mt-4 text-xs font-semibold text-amber-700 flex items-center gap-1">
                <span>혼합 용액 지침 확인</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Choice: 알고 있음 */}
      {choice === 'known' && (
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-sky-700" />
              시약 성분을 알고 있는 경우
            </h3>
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              다시 선택
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            단일 시약의 명칭을 알고 계시다면, <strong>시약 검색</strong> 메뉴에서 해당 시약의 공식 학교 폐액 분류(폐산, 폐염기, 무기계 등)와 취급 안전 수칙을 즉시 조회하실 수 있습니다.
          </p>
          <button
            onClick={() => setActiveTab('search')}
            className="py-3 px-5 rounded-xl bg-sky-900 hover:bg-sky-800 text-white text-sm font-bold shadow-xs transition-colors flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>시약 검색으로 이동하기</span>
          </button>
        </div>
      )}

      {/* Choice: 혼합물 (Section 10 Strict Requirement) */}
      {choice === 'mixture' && (
        <div className="p-6 sm:p-8 bg-amber-50/90 border-2 border-amber-300 rounded-2xl shadow-xs space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-amber-200 text-amber-900 rounded-xl">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-amber-950">
                혼합 용액 안내
              </h3>
            </div>
            <button
              onClick={handleReset}
              className="text-xs font-semibold text-amber-800 hover:text-amber-950 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              다시 선택
            </button>
          </div>

          <div className="p-4 bg-white/95 rounded-xl border border-amber-200 space-y-3">
            <p className="text-base font-bold text-rose-800">
              혼합 용액은 이 앱에서 폐액 분류를 판단하지 않습니다.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              여러 시약이 혼합된 반응액은 복합적인 화학적 상호작용(미반응 산/염기 잔류, 산화제 잔여, 중금속 착물 형성 등)으로 인해 단순 지시약이나 단일 물질 규칙으로 안전하게 분류할 수 없습니다.
            </p>
            <div className="p-3 bg-amber-50 rounded-lg text-xs font-bold text-amber-900">
              👉 담당 선생님께 문의하여 전용 폐액 수거 방침에 따라 처리하십시오.
            </div>
          </div>
        </div>
      )}

      {/* Choice: 모름 -> Indicator Test View (Section 10 & 11) */}
      {choice === 'unknown' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800">
              지시약 액성 확인 도우미 활성화됨
            </span>
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              처음으로
            </button>
          </div>
          <IndicatorTestView />
        </div>
      )}
    </div>
  );
};
