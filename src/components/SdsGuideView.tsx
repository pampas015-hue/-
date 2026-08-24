import React, { useState } from 'react';
import { sdsOverviewGuide } from '../data/labRules';
import { chemicalsData } from '../data/chemicals';
import { Chemical } from '../types';
import { 
  FileText, 
  ShieldAlert, 
  Search, 
  ChevronRight, 
  ExternalLink, 
  AlertTriangle,
  Info,
  CheckCircle2
} from 'lucide-react';

interface SdsGuideViewProps {
  onSelectChemical: (chemical: Chemical) => void;
}

export const SdsGuideView: React.FC<SdsGuideViewProps> = ({ onSelectChemical }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = chemicalsData.filter(
    (c) =>
      c.name.includes(searchTerm) ||
      c.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.casNumber.includes(searchTerm)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <FileText className="w-6 h-6 text-sky-800" />
          <span>SDS (물질안전보건자료) 종합 안내</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Safety Data Sheet의 16개 표준 항목 구조와 화학물질별 안전취급 규격을 학습합니다.
        </p>
      </div>

      {/* Mandatory SDS Priority Notice (Prompt Section 7) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 space-y-2">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
          <span>[필수 원칙] SDS 정보와 학교 폐액 분류의 우선순위</span>
        </div>
        <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
          SDS 정보는 화학물질의 과학적 안전 특성을 파악하기 위한 <strong>보조 자료</strong>입니다. 
          SDS의 폐기 정보는 산업용 표준 지침이므로 이를 임의로 학교 폐액 분류로 전환해서는 안 되며, 
          <strong>학교의 등록된 폐액 분류(폐산/폐염기/무기계/확인 필요)와 담당 선생님의 지시가 최우선</strong>입니다.
        </p>
        <div className="pt-1 text-xs font-semibold text-amber-800">
          * 학교 데이터베이스에 분류가 없는 경우: <strong>학교 폐액 분류 확인 필요 → SDS 정보 확인 → 담당 선생님께 문의</strong>
        </div>
      </div>

      {/* SDS Standard Sections Structure */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-sky-700" />
          <span>{sdsOverviewGuide.title} 핵심 항목</span>
        </h3>
        <p className="text-xs text-slate-600">
          {sdsOverviewGuide.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {sdsOverviewGuide.sections.map((sec) => (
            <div
              key={sec.num}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-lg bg-sky-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {sec.num}
              </span>
              <div>
                <div className="text-xs font-bold text-slate-800">
                  {sec.title}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  {sec.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick SDS Chemical Lookup */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              시약별 개별 SDS 바로 열람
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              조회하고자 하는 시약을 선택하여 H-코드, 권장 보호구, 응급처치 요령을 확인하세요.
            </p>
          </div>
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="시약 이름 검색..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-sky-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-2">
          {filtered.slice(0, 15).map((chem) => (
            <button
              key={chem.id}
              onClick={() => onSelectChemical(chem)}
              className="p-3 rounded-xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200 hover:border-sky-200 text-left transition-all group flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-bold text-slate-800 group-hover:text-sky-900">
                  {chem.name}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {chem.casNumber}
                </div>
              </div>
              <span className="text-[11px] font-semibold text-sky-700 flex items-center gap-0.5">
                <span>SDS 보기</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
