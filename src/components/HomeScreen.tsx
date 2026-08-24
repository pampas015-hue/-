import React, { useState } from 'react';
import { ActiveTab, Chemical } from '../types';
import { 
  Search, 
  AlertTriangle, 
  HelpCircle, 
  BookOpen, 
  FileText, 
  ShieldCheck, 
  FlaskConical, 
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { chemicalsData } from '../data/chemicals';

interface HomeScreenProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSearchSubmit: (query: string) => void;
  onSelectChemical: (chemical: Chemical) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  setActiveTab,
  onSearchSubmit,
  onSelectChemical
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchInput.trim()) {
      onSearchSubmit(searchInput.trim());
      setActiveTab('search');
    } else {
      setActiveTab('search');
    }
  };

  const handleQuickTagClick = (chemName: string) => {
    const found = chemicalsData.find(c => c.name === chemName || c.name.includes(chemName));
    if (found) {
      onSelectChemical(found);
    } else {
      onSearchSubmit(chemName);
      setActiveTab('search');
    }
  };

  const popularChemicals = [
    '황산', '묽은염산', '수산화나트륨', '과산화수소', 
    '황산구리', '에탄올', 'BTB', '질산칼륨'
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-10">
      {/* 1. Header Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold">
          <FlaskConical className="w-3.5 h-3.5" />
          <span>고등학교 과학실험실 안전관리 포털</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          B-LabSafe
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium">
          우리 학교 실험실 안전 도우미
        </p>
      </div>

      {/* 2. Large Search Box Section */}
      <div className="w-full max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="relative flex items-stretch shadow-md rounded-2xl bg-white border border-slate-200/90 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all p-1.5">
          <div className="flex items-center pl-3.5 text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="시약 이름을 검색하세요 (예: 황산, 수산화나트륨, CuSO4)"
            className="w-full px-3 py-3 text-slate-900 placeholder:text-slate-400 bg-transparent text-sm sm:text-base focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 sm:px-6 py-2.5 sm:py-3 bg-sky-900 hover:bg-sky-800 text-white font-semibold text-sm rounded-xl transition-colors shrink-0 shadow-xs flex items-center gap-1.5"
          >
            <span>검색</span>
          </button>
        </form>

        {/* Quick Suggestion Tags */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 pt-1">
          <span className="text-xs font-medium text-slate-500 mr-1">
            자주 찾는 시약:
          </span>
          {popularChemicals.map((name) => (
            <button
              key={name}
              onClick={() => handleQuickTagClick(name)}
              className="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-800 text-slate-600 transition-all"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Four Simple Feature Cards (Prompt Section 2) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card 1: 시약 검색 */}
        <button
          onClick={() => setActiveTab('search')}
          className="group text-left p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-sky-300 transition-all focus:outline-none flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100 mb-4 group-hover:bg-sky-100 transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-900 transition-colors">
              시약 검색
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              시약의 기본 정보와 폐액 분류를 확인합니다.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-800">
            <span>시약 목록 및 폐액 분류 조회</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 2: 혼합 주의 */}
        <button
          onClick={() => setActiveTab('mixing')}
          className="group text-left p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-amber-300 transition-all focus:outline-none flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100 mb-4 group-hover:bg-amber-100 transition-colors">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-900 transition-colors">
              혼합 주의
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              함께 취급할 때 주의해야 하는 물질을 확인합니다.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-amber-800">
            <span>2종 시약 혼합 위험도 검사</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 3: 미확인 시료 */}
        <button
          onClick={() => setActiveTab('unknown')}
          className="group text-left p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all focus:outline-none flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100 mb-4 group-hover:bg-emerald-100 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
              미확인 시료
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              물질을 모를 때 안전하게 확인하는 방법을 안내합니다.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
            <span>성분 분기 및 지시약 확인 도우미</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 4: 시약 사전 */}
        <button
          onClick={() => setActiveTab('dictionary')}
          className="group text-left p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all focus:outline-none flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center border border-indigo-100 mb-4 group-hover:bg-indigo-100 transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-900 transition-colors">
              시약 사전
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              실험실에서 사용하는 다양한 화학물질을 확인합니다.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-800">
            <span>우리 학교 시약 & 대표 시약 사전</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      {/* 4. Bottom Quick Links (Prompt Section 2) */}
      <div className="pt-4 border-t border-slate-200/70">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => setActiveTab('sds')}
            className="flex items-center gap-3 p-4 rounded-xl bg-slate-100/70 hover:bg-slate-100 border border-slate-200 text-left transition-colors group"
          >
            <div className="p-2 rounded-lg bg-white text-slate-700 border border-slate-200 shrink-0">
              <FileText className="w-4 h-4 text-sky-700" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-slate-800 group-hover:text-sky-800 transition-colors">
                SDS 정보
              </div>
              <p className="text-xs text-slate-500">
                물질안전보건자료 구성 및 유해·위험성 정보 이해 가이드
              </p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className="flex items-center gap-3 p-4 rounded-xl bg-slate-100/70 hover:bg-slate-100 border border-slate-200 text-left transition-colors group"
          >
            <div className="p-2 rounded-lg bg-white text-slate-700 border border-slate-200 shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold text-slate-800 group-hover:text-emerald-800 transition-colors">
                실험실 안전 수칙
              </div>
              <p className="text-xs text-slate-500">
                개인 보호구 착용 및 시약 취급, 비상시 행동 요령
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
