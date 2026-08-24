import React, { useState } from 'react';
import { chemicalsData } from '../data/chemicals';
import { checkChemicalCompatibility } from '../data/compatibility';
import { CompatibilityRule } from '../types';
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  HelpCircle, 
  FlaskConical, 
  RotateCcw,
  ArrowRight,
  Info,
  Flame,
  AlertOctagon
} from 'lucide-react';

interface MixingWarningViewProps {
  initialSubstanceA?: string;
  initialSubstanceB?: string;
}

export const MixingWarningView: React.FC<MixingWarningViewProps> = ({
  initialSubstanceA = '',
  initialSubstanceB = ''
}) => {
  const [substanceA, setSubstanceA] = useState<string>(initialSubstanceA);
  const [substanceB, setSubstanceB] = useState<string>(initialSubstanceB);
  const [result, setResult] = useState<CompatibilityRule | null>(null);

  const handleCheck = () => {
    if (!substanceA || !substanceB) return;
    if (substanceA === substanceB) {
      setResult({
        id: 'same-substance',
        substanceA,
        substanceB,
        status: 'verified',
        warning: '동일한 단일 물질입니다. (단, 농도차에 의한 희석 발열 주의)',
        source: '기본 화학 원리'
      });
      return;
    }
    const rule = checkChemicalCompatibility(substanceA, substanceB);
    setResult(rule);
  };

  const handleReset = () => {
    setSubstanceA('');
    setSubstanceB('');
    setResult(null);
  };

  const sampleDangerousPairs = [
    { a: '황산', b: '수산화나트륨', label: '강산 + 강염기 (극심한 발열/비산)' },
    { a: '과산화수소', b: '철분말', label: '산화제 + 금속촉매 (폭발적 산소 방출)' },
    { a: '요오드', b: '암모니아수', label: '요오드 + 암모니아 (접촉폭발물 생성)' },
    { a: '질산칼륨', b: '마그네슘분말', label: '산화제 + 가연성금속 (순간 섬광폭발)' },
    { a: '묽은염산', b: '암모니아수', label: '염산 + 암모니아 (유해 백색연무 발생)' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
          <span>혼합 주의 확인 (Chemical Compatibility)</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          실험실에서 2가지 시약을 함께 다루거나 혼합할 때 발생할 수 있는 위험성을 검사합니다.
        </p>
      </div>

      {/* Critical Rule Notice Banner */}
      <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="font-bold text-amber-950">
            [중요] 혼합 용액 및 혼합 폐액에 관한 철칙
          </p>
          <p className="text-amber-800 leading-relaxed">
            혼합 용액 및 혼합 폐액은 <strong>이 앱에서 폐액 분류를 판단하지 않습니다.</strong> 
            임의로 폐산/폐염기/무기계 통에 투입하지 마시고, 반드시 <strong>담당 선생님께 문의</strong>하세요.
          </p>
        </div>
      </div>

      {/* Selector Box */}
      <div className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Substance A Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              시약 1 (물질 A)
            </label>
            <select
              value={substanceA}
              onChange={(e) => {
                setSubstanceA(e.target.value);
                setResult(null);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all"
            >
              <option value="">시약 1을 선택하세요</option>
              {chemicalsData.map((c) => (
                <option key={`a-${c.id}`} value={c.name}>
                  {c.name} ({c.formula || c.englishName}) - {c.schoolCategory}
                </option>
              ))}
            </select>
          </div>

          {/* Substance B Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              시약 2 (물질 B)
            </label>
            <select
              value={substanceB}
              onChange={(e) => {
                setSubstanceB(e.target.value);
                setResult(null);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 outline-none transition-all"
            >
              <option value="">시약 2를 선택하세요</option>
              {chemicalsData.map((c) => (
                <option key={`b-${c.id}`} value={c.name}>
                  {c.name} ({c.formula || c.englishName}) - {c.schoolCategory}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleCheck}
            disabled={!substanceA || !substanceB}
            className="flex-1 py-3 px-6 rounded-xl bg-sky-900 hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <FlaskConical className="w-4 h-4" />
            <span>혼합 반응 위험성 검사</span>
          </button>

          {(substanceA || substanceB || result) && (
            <button
              onClick={handleReset}
              className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold transition-colors"
              title="초기화"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Result Display Box */}
      {result && (
        <div className="animate-fadeIn">
          {result.status === 'prohibited' && (
            <div className="p-6 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-950 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-rose-200/80 text-rose-800">
                    <AlertOctagon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                      혼합 위험도 판정
                    </span>
                    <h3 className="text-xl font-extrabold text-rose-900">
                      [혼합 금지] 심각한 위험 반응
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white">
                  PROHIBITED
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/90 border border-rose-200 space-y-1.5">
                <div className="text-sm font-bold text-rose-900">
                  {result.substanceA} + {result.substanceB}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {result.warning}
                </p>
                {result.hazardDetails && (
                  <div className="text-xs text-rose-700 font-semibold pt-1">
                    위험 유형: {result.hazardDetails}
                  </div>
                )}
              </div>

              <div className="text-xs text-rose-800 flex items-center justify-between pt-1">
                <span>출처: {result.source}</span>
                <strong>절대 임의로 섞지 마세요.</strong>
              </div>
            </div>
          )}

          {result.status === 'caution' && (
            <div className="p-6 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-200/80 text-amber-800">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      혼합 위험도 판정
                    </span>
                    <h3 className="text-xl font-extrabold text-amber-900">
                      [혼합 주의] 발열 / 가스 발생 주의
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-600 text-white">
                  CAUTION
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/90 border border-amber-200 space-y-1.5">
                <div className="text-sm font-bold text-amber-900">
                  {result.substanceA} + {result.substanceB}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {result.warning}
                </p>
                {result.hazardDetails && (
                  <div className="text-xs text-amber-700 font-semibold pt-1">
                    주의 사항: {result.hazardDetails}
                  </div>
                )}
              </div>

              <div className="text-xs text-amber-800 flex items-center justify-between pt-1">
                <span>출처: {result.source}</span>
                <span>보안경 착용 및 후드 내 취급 필수</span>
              </div>
            </div>
          )}

          {result.status === 'verified' && (
            <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-200/80 text-emerald-800">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      혼합 위험도 판정
                    </span>
                    <h3 className="text-xl font-extrabold text-emerald-900">
                      [안전/비반응] 급격한 위험 반응 없음
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white">
                  VERIFIED
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/90 border border-emerald-200 space-y-1.5">
                <div className="text-sm font-bold text-emerald-900">
                  {result.substanceA} + {result.substanceB}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {result.warning}
                </p>
              </div>

              <div className="text-xs text-emerald-800 flex items-center justify-between pt-1">
                <span>출처: {result.source}</span>
                <span>폐기 시에는 각 물질의 폐기 기준 준수</span>
              </div>
            </div>
          )}

          {result.status === 'unknown' && (
            <div className="p-6 rounded-2xl bg-slate-100 border-2 border-slate-300 text-slate-900 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-slate-200 text-slate-700">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      혼합 위험도 판정
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-800">
                      [미확인] 혼합 여부 미등록
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-600 text-white">
                  UNKNOWN
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-800">
                  {result.substanceA} + {result.substanceB}
                </div>
                <p className="text-sm text-rose-700 font-bold leading-relaxed">
                  혼합 여부가 확인되지 않았습니다.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  미확인 조합을 임의로 혼합하거나 폐액통에 섞으면 예상치 못한 발열이나 유독 가스가 발생할 수 있습니다. <strong>임의로 혼합하지 말고 담당 선생님께 문의하세요.</strong>
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dangerous Chemical Pairs Cheat Sheet */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-rose-600" />
          실험실 대표적 혼합 금지 사례 바로 확인하기
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {sampleDangerousPairs.map((pair, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSubstanceA(pair.a);
                setSubstanceB(pair.b);
                setResult(checkChemicalCompatibility(pair.a, pair.b));
              }}
              className="p-3 rounded-xl bg-slate-50 hover:bg-rose-50/60 border border-slate-200 hover:border-rose-200 text-left transition-all group"
            >
              <div className="text-xs font-bold text-slate-800 group-hover:text-rose-900 flex items-center justify-between">
                <span>{pair.a} + {pair.b}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {pair.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
