import { IndicatorRule } from '../types';

export const indicatorRules: IndicatorRule[] = [
  // BTB
  {
    indicator: 'BTB',
    color: '노란색',
    interpretation: '산성 가능성',
    pHRange: 'pH 6.0 미만 (산성 영역)',
    description: 'BTB 용액이 뚜렷한 노란색을 띠면 시료가 산성일 가능성이 높습니다.'
  },
  {
    indicator: 'BTB',
    color: '초록색',
    interpretation: '중성 부근 가능성',
    pHRange: 'pH 6.0 ~ 7.6 (중성 전이 영역)',
    description: 'BTB 용액이 초록색을 띠면 시료가 중성 부근일 가능성이 높습니다.'
  },
  {
    indicator: 'BTB',
    color: '파란색',
    interpretation: '염기성 가능성',
    pHRange: 'pH 7.6 초과 (염기성 영역)',
    description: 'BTB 용액이 짙은 파란색을 띠면 시료가 염기성일 가능성이 높습니다.'
  },

  // 메틸오렌지
  {
    indicator: '메틸오렌지',
    color: '붉은색',
    interpretation: '산성 가능성',
    pHRange: 'pH 3.1 미만 (강산성 영역)',
    description: '메틸오렌지가 붉은색을 띠면 시료가 강한 산성일 가능성이 높습니다.'
  },
  {
    indicator: '메틸오렌지',
    color: '주황색',
    interpretation: '산성 가능성',
    pHRange: 'pH 3.1 ~ 4.4 (약산성 전이 영역)',
    description: '메틸오렌지가 주황색을 띠면 시료가 약산성 영역일 가능성이 높습니다.'
  },
  {
    indicator: '메틸오렌지',
    color: '노란색',
    interpretation: '중성 부근 가능성',
    pHRange: 'pH 4.4 이상 (약산성~중성~염기성)',
    description: '메틸오렌지가 노란색을 띠면 pH 4.4 이상(중성 또는 염기성 가능성)입니다.'
  },

  // 페놀프탈레인
  {
    indicator: '페놀프탈레인',
    color: '무색 (변화 없음)',
    interpretation: '산성 가능성',
    pHRange: 'pH 8.3 미만 (산성 또는 중성)',
    description: '페놀프탈레인이 무색을 유지하는 경우, 산성이거나 중성일 가능성이 있습니다. (염기성은 아님)'
  },
  {
    indicator: '페놀프탈레인',
    color: '분홍색 / 붉은색',
    interpretation: '염기성 가능성',
    pHRange: 'pH 8.3 초과 (염기성 영역)',
    description: '페놀프탈레인이 선명한 분홍색 또는 붉은색으로 변색되면 시료가 염기성일 가능성이 매우 높습니다.'
  }
];

export const generalSafetyNotice = `이 앱은 실험실 안전관리 보조 도구입니다. 최종 폐기는 학교의 폐기 기준과 담당 선생님의 지시를 따르세요.`;
