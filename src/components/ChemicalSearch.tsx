import React, { useState, useMemo } from 'react';
import { Chemical, SchoolCategory, DisposalCategory } from '../types';
import { DisposalBadge } from './DisposalBadge';
import { chemicalsData } from '../data/chemicals';
import { 
  Search, 
  Filter, 
  X, 
  FlaskConical, 
  ChevronRight, 
  AlertTriangle,
  Info
} from 'lucide-react';

interface ChemicalSearchProps {
  initialQuery?: string;
  onSelectChemical: (chemical: Chemical) => void;
}

export const ChemicalSearch: React.FC<ChemicalSearchProps> = ({
  initialQuery = '',
  onSelectChemical
}) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedSchoolCategory, setSelectedSchoolCategory] = useState<string>('all');
  const [selectedDisposalCategory, setSelectedDisposalCategory] = useState<string>('all');

  // Filter only school-available chemicals or all
  const [showAllCatalog, setShowAllCatalog] = useState(true);

  const schoolCategories: SchoolCategory[] = ['산', '염기', '무기물', '유기물', '산화제', '지시약'];
  const disposalCategories: DisposalCategory[] = ['폐산', '폐염기', '무기계', '확인 필요'];

  // Normalize formula search (e.g. H2SO4 matches H₂SO₄)
  const normalizeText = (text: string) => {
    return text
      .toLowerCase()
      .replace(/₀/g, '0')
      .replace(/₁/g, '1')
      .replace(/₂/g, '2')
      .replace(/₃/g, '3')
      .replace(/₄/g, '4')
      .replace(/₅/g, '5')
      .replace(/₆/g, '6')
      .replace(/₇/g, '7')
      .replace(/₈/g, '8')
      .replace(/₉/g, '9')
      .replace(/[\s\-\_\(\)\·]/g, '');
  };

  const filteredChemicals = useMemo(() => {
    const queryNorm = normalizeText(searchQuery);

    return chemicalsData.filter((chem) => {
      // Filter by availability if toggle is off
      if (!showAllCatalog && !chem.schoolAvailable) return false;

      // School Category filter
      if (selectedSchoolCategory !== 'all' && chem.schoolCategory !== selectedSchoolCategory) {
        return false;
      }

      // Disposal Category filter
      if (selectedDisposalCategory !== 'all' && chem.disposalCategory !== selectedDisposalCategory) {
        return false;
      }

      // If query is empty, pass all
      if (!queryNorm) return true;

      const nameNorm = normalizeText(chem.name);
      const engNorm = normalizeText(chem.englishName);
      const formulaNorm = normalizeText(chem.formula);
      const casNorm = normalizeText(chem.casNumber);

      return (
        nameNorm.includes(queryNorm) ||
        engNorm.includes(queryNorm) ||
        formulaNorm.includes(queryNorm) ||
        casNorm.includes(queryNorm) ||
        chem.schoolCategory.includes(searchQuery.trim())
      );
    });
  }, [searchQuery, selectedSchoolCategory, selectedDisposalCategory, showAllCatalog]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedSchoolCategory('all');
    setSelectedDisposalCategory('all');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Search Header */}
      <div className="text-left space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <FlaskConical className="w-6 h-6 text-sky-800" />
          <span>시약 검색 & 폐액 분류</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          한국어명, 영문명, 화학식(H₂SO₄/HCl/NaOH 등), CAS 번호로 검색하세요.
        </p>
      </div>

      {/* Search Bar & Filters Card */}
      <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4 text-left">
        {/* Main Search Input */}
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="시약 이름, 화학식, 영문명, CAS 번호 입력..."
            className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm sm:text-base placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 p-1 rounded-md text-slate-400 hover:text-slate-600"
              aria-label="지우기"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="space-y-2.5 pt-1">
          {/* 1. School Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-500 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              학교 분류:
            </span>
            <button
              onClick={() => setSelectedSchoolCategory('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                selectedSchoolCategory === 'all'
                  ? 'bg-sky-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체
            </button>
            {schoolCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedSchoolCategory(cat)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedSchoolCategory === cat
                    ? 'bg-sky-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 2. Disposal Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-500 mr-1">
              폐액 분류:
            </span>
            <button
              onClick={() => setSelectedDisposalCategory('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                selectedDisposalCategory === 'all'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체
            </button>
            {disposalCategories.map((cat) => {
              const colorMap = {
                '폐산': 'text-rose-700 bg-rose-50 border-rose-200',
                '폐염기': 'text-sky-700 bg-sky-50 border-sky-200',
                '무기계': 'text-emerald-700 bg-emerald-50 border-emerald-200',
                '확인 필요': 'text-amber-700 bg-amber-50 border-amber-200'
              }[cat];

              const isSelected = selectedDisposalCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedDisposalCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg font-bold border transition-all ${
                    isSelected
                      ? `${colorMap} ring-2 ring-slate-400 shadow-xs font-extrabold`
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            {(searchQuery || selectedSchoolCategory !== 'all' || selectedDisposalCategory !== 'all') && (
              <button
                onClick={clearFilters}
                className="ml-auto text-xs text-rose-600 hover:underline flex items-center gap-0.5"
              >
                <X className="w-3.5 h-3.5" />
                필터 초기화
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          검색 결과 <strong className="font-bold text-slate-800">{filteredChemicals.length}</strong> 건
        </span>
        <span className="text-[11px] text-slate-400">
          카드를 클릭하면 상세 SDS 및 혼합 주의 정보를 확인합니다.
        </span>
      </div>

      {/* Results List */}
      {filteredChemicals.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <FlaskConical className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">
            검색 결과가 없습니다
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            철자나 띄어쓰기를 확인하거나, 다른 검색어 또는 화학식으로 다시 검색해 보세요.
          </p>
          <button
            onClick={clearFilters}
            className="mt-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
          >
            전체 시약 목록 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredChemicals.map((chem) => (
            <button
              key={chem.id}
              onClick={() => onSelectChemical(chem)}
              className="text-left p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:shadow-sm transition-all flex flex-col justify-between group focus:outline-none"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-bold text-slate-900 group-hover:text-sky-900 transition-colors">
                      {chem.name}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {chem.schoolCategory}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    {chem.englishName}
                  </div>
                  <div className="text-xs font-mono font-semibold text-sky-800 mt-0.5">
                    {chem.formula}
                  </div>
                </div>

                {/* Disposal Category Badge */}
                <div className="shrink-0 text-right">
                  <DisposalBadge category={chem.disposalCategory} size="sm" />
                </div>
              </div>

              {/* Hazards summary preview */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {chem.hazards.slice(0, 2).map((h, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      {h}
                    </span>
                  ))}
                  {chem.hazards.length > 2 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-400">
                      +{chem.hazards.length - 2}
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-sky-700 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  <span>상세보기</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
