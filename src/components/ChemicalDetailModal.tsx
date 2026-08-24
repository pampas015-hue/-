import React, { useState } from 'react';
import { Chemical, ActiveTab } from '../types';
import { DisposalBadge } from './DisposalBadge';
import { 
  X, 
  AlertTriangle, 
  FileText, 
  FlaskConical, 
  ExternalLink, 
  ShieldCheck, 
  Info,
  ChevronDown,
  ChevronUp,
  Building2,
  Tag
} from 'lucide-react';

interface ChemicalDetailModalProps {
  chemical: Chemical | null;
  onClose: () => void;
  onCheckMixing?: (chemicalName: string) => void;
  setActiveTab?: (tab: ActiveTab) => void;
}

export const ChemicalDetailModal: React.FC<ChemicalDetailModalProps> = ({
  chemical,
  onClose,
  onCheckMixing,
  setActiveTab
}) => {
  const [sdsExpanded, setSdsExpanded] = useState(false);

  if (!chemical) return null;

  const handleMixingClick = () => {
    onClose();
    if (onCheckMixing) {
      onCheckMixing(chemical.name);
    }
  };

  const handleSdsTabClick = () => {
    onClose();
    if (setActiveTab) {
      setActiveTab('sds');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-xl overflow-hidden text-left"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between p-5 sm:p-6 border-b border-slate-100 bg-slate-50/70">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                {chemical.schoolAvailable ? '우리 학교 보유 시약' : '참고용 대표 시약'}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                CAS {chemical.casNumber}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-1.5 flex items-center gap-2">
              {chemical.name}
            </h2>
            <p className="text-sm font-medium text-slate-500">
              {chemical.englishName}
            </p>
            <p className="text-sm font-mono font-semibold text-sky-800 mt-0.5">
              {chemical.formula}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Top Attributes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                <Tag className="w-3 h-3 text-slate-400" />
                학교 분류
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {chemical.schoolCategory}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                <FlaskConical className="w-3 h-3 text-slate-400" />
                상태 및 농도
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-1 truncate" title={chemical.physicalState}>
                {chemical.concentration ? chemical.concentration : chemical.physicalState}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-slate-400" />
                제조/출처
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-1 truncate" title={chemical.manufacturer}>
                {chemical.manufacturer}
              </div>
            </div>
          </div>

          {/* 주요 위험성 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              주요 위험성
            </div>
            <div className="flex flex-wrap gap-1.5">
              {chemical.hazards.map((h, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200/80"
                >
                  {h}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              물리적 상태: {chemical.physicalState}
            </p>
          </div>

          {/* 학교 폐액 분류 (Prominent Display) */}
          <div className="space-y-2">
            <DisposalBadge category={chemical.disposalCategory} size="lg" />
            <p className="text-xs text-slate-600 px-1 leading-relaxed">
              <strong>폐기 지침:</strong> {chemical.disposalNotes}
            </p>
          </div>

          {/* SDS Section */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <button
              onClick={() => setSdsExpanded(!sdsExpanded)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-700" />
                <span className="text-sm font-bold text-slate-800">
                  SDS 정보
                </span>
                <span className="text-xs text-sky-700 font-medium bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  {sdsExpanded ? '상세 접기' : 'SDS 정보 보기'}
                </span>
              </div>
              {sdsExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </button>

            {sdsExpanded && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-3.5 text-xs text-slate-700">
                {/* Official Source */}
                {chemical.sds.officialSource && (
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200">
                    <span className="font-medium text-slate-600">공식 SDS 출처:</span>
                    <span className="font-semibold text-slate-800">{chemical.sds.officialSource}</span>
                  </div>
                )}

                {/* H-codes */}
                <div>
                  <span className="font-bold text-slate-800 block mb-1">유해·위험문구:</span>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
                    {chemical.sds.hazards.map((hz, i) => (
                      <li key={i}>{hz}</li>
                    ))}
                  </ul>
                </div>

                {/* Handling & Storage */}
                <div>
                  <span className="font-bold text-slate-800 block mb-0.5">취급 및 저장 방법:</span>
                  <p className="text-slate-600">{chemical.sds.handlingAndStorage}</p>
                </div>

                {/* Stability & Reactivity */}
                <div>
                  <span className="font-bold text-slate-800 block mb-0.5">안정성 및 반응성:</span>
                  <p className="text-slate-600">{chemical.sds.stabilityAndReactivity}</p>
                </div>

                {/* PPE */}
                <div>
                  <span className="font-bold text-slate-800 block mb-1">권장 개인보호구(PPE):</span>
                  <div className="flex flex-wrap gap-1">
                    {chemical.sds.ppe.map((p, i) => (
                      <span key={i} className="px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-200 rounded text-[11px] font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* First Aid */}
                <div className="p-2.5 rounded-lg bg-rose-50/60 border border-rose-100 text-rose-900">
                  <span className="font-bold block mb-0.5 text-rose-800">응급조치 요령:</span>
                  <p className="text-rose-700">{chemical.sds.firstAid}</p>
                </div>

                {/* SDS vs School rule reminder */}
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                  <strong>안내:</strong> SDS의 폐기 정보는 일반 표준 지침입니다. 교내에서는 <strong>학교 폐액 분류</strong>가 우선 적용됩니다. 분류가 확인되지 않은 경우 담당 선생님께 문의하세요.
                </div>
              </div>
            )}
          </div>

          {/* 혼합 주의 Section */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                혼합 주의 확인
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {chemical.name}을(를) 다른 시약과 함께 취급할 때의 반응 위험성을 확인합니다.
              </p>
            </div>
            <button
              onClick={handleMixingClick}
              className="shrink-0 w-full sm:w-auto px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shadow-xs transition-colors"
            >
              혼합 주의 확인
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 text-center">
          <p className="text-xs text-slate-500 font-medium">
            최종 폐기는 학교의 폐기 기준과 <strong className="text-slate-800">담당 선생님의 지시</strong>를 따르세요.
          </p>
        </div>
      </div>
    </div>
  );
};
