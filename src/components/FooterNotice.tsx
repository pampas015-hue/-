import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const FooterNotice: React.FC = () => {
  return (
    <div className="w-full mt-10 mb-6 px-4">
      <div className="max-w-3xl mx-auto rounded-xl bg-slate-100/90 border border-slate-200 p-4 text-center">
        <div className="flex items-center justify-center gap-2 text-slate-700 font-medium text-xs sm:text-sm">
          <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0" />
          <span>이 앱은 실험실 안전관리 보조 도구입니다.</span>
        </div>
        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
          최종 폐기는 학교의 폐기 기준과 <strong className="font-semibold text-slate-700">담당 선생님의 지시</strong>를 따르세요.
        </p>
      </div>
    </div>
  );
};
