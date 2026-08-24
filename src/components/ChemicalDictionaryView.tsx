import React, { useState } from 'react';
import { Chemical, SchoolCategory } from '../types';
import { chemicalsData } from '../data/chemicals';
import { DisposalBadge } from './DisposalBadge';
import { 
  BookOpen, 
  Building2, 
  Bookmark, 
  Search, 
  FlaskConical, 
  ChevronRight,
  Info
} from 'lucide-react';

interface ChemicalDictionaryViewProps {
  onSelectChemical: (chemical: Chemical) => void;
}

export const ChemicalDictionaryView: React.FC<ChemicalDictionaryViewProps> = ({
  onSelectChemical
}) => {
  const [tab, setTab] = useState<'school' | 'reference'>('school');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const schoolChemicals = chemicalsData.filter((c) => c.schoolAvailable);
  const referenceChemicals = chemicalsData.filter((c) => !c.schoolAvailable);

  const activeList = tab === 'school' ? schoolChemicals : referenceChemicals;

  const categories: SchoolCategory[] = ['산', '염기', '무기물', '유기물', '산화제', '지시약'];

  const filteredList = activeList.filter((chem) => {
    if (filterCategory !== 'all' && chem.schoolCategory !== filterCategory) {
      return false;
    }
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      chem.name.toLowerCase().includes(q) ||
      chem.englishName.toLowerCase().includes(q) ||
      chem.formula.toLowerCase().includes(q) ||
      chem.casNumber.includes(q)
    );
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-700" />
          <span>시약 사전 (Chemical Dictionary)</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          실험실에서 보유하고 있는 시약과 화학 수업에서 다루는 주요 대표 시약 정보를 제공합니다.
        </p>
      </div>

      {/* Main Mode Toggle: 우리 학교 시약 vs 대표 시약 */}
      <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
        <button
          onClick={() => {
            setTab('school');
            setFilterCategory('all');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
            tab === 'school'
              ? 'bg-white text-sky-950 shadow-xs border border-slate-200/80'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-4 h-4 text-sky-700" />
          <span>우리 학교 시약 ({schoolChemicals.length}종)</span>
        </button>

        <button
          onClick={() => {
            setTab('reference');
            setFilterCategory('all');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
            tab === 'reference'
              ? 'bg-white text-indigo-950 shadow-xs border border-slate-200/80'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Bookmark className="w-4 h-4 text-indigo-700" />
          <span>대표 시약 (참고용 {referenceChemicals.length}종)</span>
        </button>
      </div>

      {/* Tab Notice */}
      {tab === 'reference' && (
        <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            대표 시약은 화학 교육과정의 표준 참고 물질입니다. 
            교내 폐액 분류 기준이 공식 등록되지 않은 경우 <strong>[확인 필요]</strong>로 표시되며, 
            실제 배출 시 반드시 담당 선생님께 문의해야 합니다.
          </p>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto text-xs">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              filterCategory === 'all'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            전체 ({activeList.length})
          </button>
          {categories.map((c) => {
            const count = activeList.filter((item) => item.schoolCategory === c).length;
            if (count === 0) return null;
            return (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  filterCategory === c
                    ? 'bg-sky-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {c} ({count})
              </button>
            );
          })}
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="사전 내 검색..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none"
          />
        </div>
      </div>

      {/* Chemical Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
        {filteredList.map((chem) => (
          <button
            key={chem.id}
            onClick={() => onSelectChemical(chem)}
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-xs text-left transition-all flex flex-col justify-between group focus:outline-none"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-slate-900 group-hover:text-sky-900">
                  {chem.name}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {chem.schoolCategory}
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {chem.englishName}
              </div>
              <div className="text-xs font-mono font-semibold text-sky-800 mt-1">
                {chem.formula}
              </div>
            </div>

            <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <DisposalBadge category={chem.disposalCategory} size="sm" />
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-700 group-hover:translate-x-0.5 transition-all" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
