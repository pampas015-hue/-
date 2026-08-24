import { CompatibilityRule } from '../types';

export const compatibilityRules: CompatibilityRule[] = [
  // 1. 산 + 강염기
  {
    id: 'rule-acid-base',
    substanceA: '황산',
    substanceB: '수산화나트륨',
    status: 'prohibited',
    warning: '강산과 강염기 혼합 시 막대한 중화열 발생으로 용액이 비등하여 사방으로 튀어 심각한 화학 화상 위험이 있습니다.',
    hazardDetails: '발열 반응(중화열), 비산 및 비등 화상 위험',
    source: '한국산업안전보건공단 화학물질 혼재기준'
  },
  {
    id: 'rule-acid-koh',
    substanceA: '황산',
    substanceB: '수산화칼륨',
    status: 'prohibited',
    warning: '강산과 강염기 간의 급격한 중화 발열 반응으로 끓어 넘칠 위험이 있습니다.',
    hazardDetails: '급격한 발열, 비산 위험',
    source: '실험실 안전관리 표준 매뉴얼'
  },
  {
    id: 'rule-hcl-naoh',
    substanceA: '묽은염산',
    substanceB: '수산화나트륨',
    status: 'caution',
    warning: '중화 반응에 의한 발열이 발생합니다. 정밀 적정 실험 외에 폐액통 내에서 직접 혼합은 금지됩니다.',
    hazardDetails: '발열 반응, 튐 주의',
    source: '학교 실험실 안전 지침'
  },
  {
    id: 'rule-hcl-koh',
    substanceA: '묽은염산',
    substanceB: '수산화칼륨',
    status: 'caution',
    warning: '중화열에 의한 온도 상승 및 증기 발생 주의.',
    hazardDetails: '발열 반응',
    source: '학교 실험실 안전 지침'
  },
  {
    id: 'rule-hcl-ammonia',
    substanceA: '묽은염산',
    substanceB: '암모니아수',
    status: 'prohibited',
    warning: '기화된 염화수소(HCl)와 암모니아(NH₃)가 만나 짙은 백색 연무(염화암모늄 미세 분진)와 심한 호흡기 자극을 유발합니다.',
    hazardDetails: '유해 연무(NH₄Cl) 급격 발생, 호흡기 손상',
    source: '한국산업안전보건공단'
  },

  // 2. 과산화수소 + 금속/산화물/환원제
  {
    id: 'rule-h2o2-iron',
    substanceA: '과산화수소',
    substanceB: '철분말',
    status: 'prohibited',
    warning: '철 이온 촉매에 의해 과산화수소가 폭발적으로 분해되어 다량의 산소와 열이 급격히 방출됩니다.',
    hazardDetails: '폭발적 분해, 산소 급격 방출, 화재 위험',
    source: 'KOSHA 반응성 화학물질 안전가이드'
  },
  {
    id: 'rule-h2o2-magnesium',
    substanceA: '과산화수소',
    substanceB: '마그네슘분말',
    status: 'prohibited',
    warning: '마그네슘 분말이 과산화수소의 분해를 촉진하며 고열과 수소/산소 혼합가스 폭발 위험이 발생합니다.',
    hazardDetails: '급격한 산화 및 폭발 위험',
    source: '실험실 안전 수칙'
  },
  {
    id: 'rule-h2o2-sulfuric',
    substanceA: '과산화수소',
    substanceB: '황산',
    status: 'prohibited',
    warning: '피라냐 용액(Piranha solution)이 형성되어 극도로 강력한 산화력과 폭발성, 심각한 유기물 폭발을 유발합니다. 고교 실험실 취급 절대 금지.',
    hazardDetails: '극고온 발열, 폭발성 가스 발생, 극강의 부식성',
    source: '화학물질안전원 혼합위험성 가이드'
  },
  {
    id: 'rule-h2o2-ethanol',
    substanceA: '과산화수소',
    substanceB: '에탄올',
    status: 'prohibited',
    warning: '산화제와 유기용매의 혼합으로 불안정한 과산화유기물이 생성되거나 화재/폭발 위험이 있습니다.',
    hazardDetails: '화재 및 유기과산화물 폭발 위험',
    source: 'NFPA 491M Chemical Reactivity'
  },
  {
    id: 'rule-h2o2-potassium-iodide',
    substanceA: '과산화수소',
    substanceB: '아이오딘화칼륨',
    status: 'caution',
    warning: '아이오딘화 이온(I⁻)이 과산화수소 분해를 촉매하여 다량의 산소 거품과 반응열이 급격히 발생합니다(코끼리 치약 반응). 보안경 및 사전 용량 제어 필수.',
    hazardDetails: '급격한 기포 분출 및 발열',
    source: '과학교육 실험 안전지도서'
  },

  // 3. 요오드 + 암모니아수
  {
    id: 'rule-iodine-ammonia',
    substanceA: '요오드',
    substanceB: '암모니아수',
    status: 'prohibited',
    warning: '건조 시 스치기만 해도 폭발하는 접촉 폭발물 삼요오드화질소(NI₃)가 생성됩니다. 절대 혼합 금지.',
    hazardDetails: '접촉 폭발물(NI₃·NH₃) 생성, 극도의 폭발 위험',
    source: 'KOSHA 폭발위험물질 경고'
  },

  // 4. 질산칼륨 + 분말/가연물
  {
    id: 'rule-kno3-magnesium',
    substanceA: '질산칼륨',
    substanceB: '마그네슘분말',
    status: 'prohibited',
    warning: '강력한 산화제와 금속 분말의 혼합물은 화약(플래시 파우더) 조성으로 즉각적인 섬광 폭발 및 화재를 일으킵니다.',
    hazardDetails: '순간 폭발, 강렬한 고온 섬광',
    source: '위험물안전관리법 제1류/제2류 위험물 혼재 금지'
  },
  {
    id: 'rule-kno3-iron',
    substanceA: '질산칼륨',
    substanceB: '철분말',
    status: 'prohibited',
    warning: '산화제와 금속 분말의 혼합으로 가열이나 마찰 시 폭발적 연소 가능.',
    hazardDetails: '폭발적 산화 연소 위험',
    source: '위험물 안전 가이드'
  },

  // 5. 산 + 금속분말
  {
    id: 'rule-hcl-magnesium',
    substanceA: '묽은염산',
    substanceB: '마그네슘분말',
    status: 'caution',
    warning: '격렬한 발열과 함께 다량의 가연성/폭발성 수소(H₂) 가스가 급격히 발생합니다. 밀폐 용기 내 혼합 금지, 화기 엄금.',
    hazardDetails: '수소 가스 발생, 발열',
    source: '고등학교 화학실험 교과서'
  },
  {
    id: 'rule-hcl-iron',
    substanceA: '묽은염산',
    substanceB: '철분말',
    status: 'caution',
    warning: '수소 가스가 서서히 방출되며 산성 염화철 용액이 형성됩니다. 환기가 되는 곳에서 취급.',
    hazardDetails: '수소 가스 발생',
    source: '학교 실험실 안전 가이드'
  },

  // 6. 산 + 탄산염류
  {
    id: 'rule-acid-carbonate',
    substanceA: '묽은염산',
    substanceB: '탄산칼슘',
    status: 'caution',
    warning: '이산화탄소(CO₂) 가스가 급격히 거품을 일으키며 뿜어져 나올 수 있으므로 뚜껑을 닫지 마십시오.',
    hazardDetails: '급격한 CO₂ 발포, 압력 상승 위험',
    source: '기초 화학실험 안전 지침'
  },
  {
    id: 'rule-acid-bicarbonate',
    substanceA: '묽은염산',
    substanceB: '탄산수소나트륨',
    status: 'caution',
    warning: '급격한 CO₂ 가스 거품 발생으로 용액이 넘칠 수 있습니다.',
    hazardDetails: '가스 발생 및 비산',
    source: '기초 화학실험 안전 지침'
  },

  // 7. 무수아세트산 + 물/염기
  {
    id: 'rule-acetic-anhydride-water',
    substanceA: '무수아세트산',
    substanceB: '0.1M 수산화나트륨용액',
    status: 'prohibited',
    warning: '무수아세트산이 알칼리 수용액과 반응하여 급격한 발열 및 아세트산 증기 비산을 유발합니다.',
    hazardDetails: '발열 및 부식성 증기 발생',
    source: '유기화학 실험실 안전수칙'
  },

  // 8. 염화암모늄 + 강염기
  {
    id: 'rule-nh4cl-naoh',
    substanceA: '염화암모늄',
    substanceB: '수산화나트륨',
    status: 'caution',
    warning: '혼합 시 자극성이 강한 암모니아(NH₃) 가스가 발생합니다. 반드시 흄후드 내에서 취급하십시오.',
    hazardDetails: '유독성 암모니아 가스 발생',
    source: '고등학교 화학실험 지도서'
  },

  // 9. 안전/비반응 확인된 조합 (verified)
  {
    id: 'rule-nacl-kno3',
    substanceA: '염화나트륨',
    substanceB: '질산칼륨',
    status: 'verified',
    warning: '상온 수용액 상태에서 위험한 급격 화학반응이나 유해가스 발생이 없는 것으로 확인되었습니다. (분별결정 실험용)',
    hazardDetails: '위험 반응 없음 (단순 용해 혼합)',
    source: '표준 화학 안전 데이터베이스'
  },
  {
    id: 'rule-ethanol-glycerin',
    substanceA: '에탄올',
    substanceB: '글리세린',
    status: 'verified',
    warning: '상온에서 단순 물리적 혼합이 가능합니다. 단, 에탄올의 인화성 특성은 유지되므로 화기에 주의하십시오.',
    hazardDetails: '화학적 급격 반응 없음 (인화성 유지)',
    source: '표준 화학 안전 데이터베이스'
  },
  {
    id: 'rule-nacl-kh2po4',
    substanceA: '염화나트륨',
    substanceB: '제일인산칼륨',
    status: 'verified',
    warning: '상온에서 위험 반응이 없는 중성/미산성 염류 혼합물입니다.',
    hazardDetails: '안정',
    source: '표준 완충액 조제 데이터베이스'
  }
];

export function checkChemicalCompatibility(subA: string, subB: string): CompatibilityRule {
  const normA = subA.trim().toLowerCase();
  const normB = subB.trim().toLowerCase();

  // Find direct match or bidirectional match
  const match = compatibilityRules.find(rule => {
    const rA = rule.substanceA.trim().toLowerCase();
    const rB = rule.substanceB.trim().toLowerCase();
    return (
      (rA === normA && rB === normB) ||
      (rA === normB && rB === normA) ||
      (normA.includes(rA) && normB.includes(rB)) ||
      (normA.includes(rB) && normB.includes(rA))
    );
  });

  if (match) {
    return match;
  }

  // If unknown combination, adhere strictly to prompt rules:
  return {
    id: `unknown-${normA}-${normB}`,
    substanceA: subA,
    substanceB: subB,
    status: 'unknown',
    warning: '혼합 여부가 확인되지 않았습니다. 임의로 혼합하지 말고 담당 선생님께 문의하세요.',
    hazardDetails: '미확인 상호작용 (안전성 보장 불가)',
    source: 'B-LabSafe 안전검증 시스템'
  };
}
