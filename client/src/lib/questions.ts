export interface Question {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  scoreA: 'E' | 'S' | 'T' | 'J';
  scoreB: 'I' | 'N' | 'F' | 'P';
}

const baseQuestions: Question[] = [
  // E vs I (10문항)
  {
    id: 1,
    question: "사람들과 함께할 때와 혼자 있을 때 중 언제 에너지를 얻나요?",
    optionA: "사람들과 함께할 때 에너지가 솟아나고 활기를 느낀다",
    optionB: "혼자 조용히 생각하거나 개인적인 취미 활동을 할 때 에너지를 얻는다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 2,
    question: "대화 시 당신의 스타일은?",
    optionA: "상대방의 이야기를 듣기보다는 내 생각을 먼저 말하는 편이다",
    optionB: "상대방의 이야기를 듣고 생각한 후 조심스럽게 의견을 제시하는 편이다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 3,
    question: "모임 참여에 대한 선호는?",
    optionA: "새로운 사람들과 만나는 사교 모임에 참여하는 것을 즐긴다",
    optionB: "아는 사람들과 깊이 있는 관계를 유지하는 소수의 모임을 선호한다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 4,
    question: "행동하기 전에 당신은?",
    optionA: "일단 부딪혀보고 경험을 통해 배운다",
    optionB: "충분히 생각하고 계획하며, 겉으로 드러내지 않는 편이다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 5,
    question: "선호하는 소통 방식은?",
    optionA: "전화나 문자보다는 직접 만나서 소통하는 것을 선호한다",
    optionB: "직접 만나기보다는 전화나 문자, 이메일 등 비대면 소통을 선호한다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 6,
    question: "주변 환경에 대한 선호는?",
    optionA: "소음이나 활동적인 분위기에 쉽게 적응하고 편안함을 느낀다",
    optionB: "조용하고 집중할 수 있는 환경에서 일이나 생각을 처리하는 것이 더 편하다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 7,
    question: "아이디어가 떠오르면?",
    optionA: "즉시 다른 사람들과 공유하고 논의하고 싶어 한다",
    optionB: "혼자 다듬고 정리한 후에야 다른 사람들에게 공개한다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 8,
    question: "많은 사람들 속에 있을 때?",
    optionA: "많은 사람들에게 둘러싸여 있을 때도 외로움을 느끼지 않는다",
    optionB: "많은 사람 속에 있어도 때때로 고독하거나 외로움을 느낀다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 9,
    question: "감정이나 생각 표현은?",
    optionA: "나의 감정이나 생각을 겉으로 명확하게 표현하는 편이다",
    optionB: "나의 감정이나 생각을 속으로 정리하며, 쉽게 겉으로 드러내지 않는다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 10,
    question: "활동 속도와 스타일은?",
    optionA: "활동적이고 빠르게 움직이는 것을 선호하며, 지루함을 견디기 힘들어한다",
    optionB: "느리고 신중하게 움직이며, 혼자만의 생각에 몰두하는 시간을 좋아한다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  // S vs N (10문항)
  {
    id: 11,
    question: "정보 신뢰에 대한 선호는?",
    optionA: "현재의 사실과 경험을 기반으로 구체적이고 현실적인 정보를 신뢰한다",
    optionB: "미래의 가능성과 숨겨진 의미 등 추상적인 아이디어를 탐색하는 것을 즐긴다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 12,
    question: "업무 처리 방식은?",
    optionA: "단계적이고 실제적인 접근 방식을 선호한다",
    optionB: "전체적인 큰 그림을 먼저 파악하고 다양한 이론을 연결하는 것을 선호한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 13,
    question: "관찰할 때 초점은?",
    optionA: "눈앞에 보이는 세부 사항과 정확성에 초점을 맞추어 관찰한다",
    optionB: "패턴, 상징, 잠재적인 의미 등 보이지 않는 연결고리를 찾으려고 노력한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 14,
    question: "선호하는 표현 방식은?",
    optionA: "비유적이거나 추상적인 표현보다는 직설적이고 명확한 설명을 선호한다",
    optionB: "비유나 은유를 좋아하며, 말하는 사람의 의도를 파악하려고 노력한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 15,
    question: "문제 해결 방법은?",
    optionA: "검증된 경험과 관습을 바탕으로 안정적인 방법을 따른다",
    optionB: "새로운 아이디어와 혁신적인 해결책을 찾는 것에 흥미를 느낀다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 16,
    question: "기억과 예측 중 더 집중하는 것은?",
    optionA: "과거의 기억을 상세하고 정확하게 회상하는 편이다",
    optionB: "과거의 기억보다는 미래에 대한 예측과 상상에 더 많은 시간을 할애한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 17,
    question: "이야기할 때 당신은?",
    optionA: "재미있는 이야기가 있다면 구체적인 디테일을 놓치지 않고 설명한다",
    optionB: "이야기의 핵심 요점이나 교훈을 중심으로 간략하게 전달한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 18,
    question: "학습에 대한 흥미는?",
    optionA: "실용성이 없는 이론적인 학습에는 큰 관심이 없다",
    optionB: "실용적이지 않더라도 흥미로운 이론 자체를 배우는 것에 열광한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 19,
    question: "상상력에 대한 태도는?",
    optionA: "발을 땅에 딛고 서 있는 것처럼 현실적인 것을 좋아하며 공상과는 거리가 멀다",
    optionB: "머릿속으로 공상을 즐겨 하며, 현실보다 상상의 세계에 몰두할 때가 많다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 20,
    question: "주변 환경 인식은?",
    optionA: "세심한 관찰을 통해 주변 환경의 작은 변화도 잘 알아차린다",
    optionB: "작은 디테일보다는 전체적인 분위기나 느낌을 더 중요하게 느낀다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  // T vs F (10문항)
  {
    id: 21,
    question: "결정을 내릴 때 가장 중요한 것은?",
    optionA: "객관적인 사실과 논리를 가장 중요하게 고려한다",
    optionB: "상황적인 가치나 타인의 감정을 가장 중요하게 고려한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 22,
    question: "비판을 받을 때 당신은?",
    optionA: "개인적인 공격보다는 피드백으로 받아들이는 편이다",
    optionB: "개인적인 감정이 상하고 기분이 나빠지기 쉽다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 23,
    question: "타인을 도울 때 중요한 것은?",
    optionA: "감정을 다독이는 것보다 문제 해결에 집중하는 것이 중요하다",
    optionB: "문제 해결보다 먼저 공감하고 정서적 지지를 해주는 것이 중요하다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 24,
    question: "공정함의 기준은?",
    optionA: "모든 사람에게 동일한 기준을 적용하는 것",
    optionB: "각 개인의 특별한 상황을 고려하는 것",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 25,
    question: "다른 사람에게 말할 때?",
    optionA: "솔직하고 직설적으로 말하는 것이 더 효율적이라고 생각한다",
    optionB: "다른 사람의 기분을 상하게 하지 않도록 부드럽게 말하는 것을 선호한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 26,
    question: "업무 환경에서 중요한 것은?",
    optionA: "개인적인 친분보다는 능력과 성과를 기준으로 판단한다",
    optionB: "인간적인 유대와 화합을 중요하게 생각한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 27,
    question: "논쟁 상황에서 당신은?",
    optionA: "감정적으로 격앙되더라도 논리가 맞는다면 자신의 의견을 굽히지 않는다",
    optionB: "감정적인 불화가 생기는 것이 싫어서 때로는 주장을 철회하기도 한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 28,
    question: "감정에 대한 태도는?",
    optionA: "감정을 통제하는 것이 중요하며, 냉정하고 침착한 태도를 유지하려고 노력한다",
    optionB: "감정 표현이 풍부하며, 따뜻하고 정이 많은 사람이라는 평가를 듣는다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 29,
    question: "타인에게 받는 오해는?",
    optionA: "때로는 차갑거나 무관심하다는 오해를 받지만, 내적으로는 그렇지 않다",
    optionB: "때로는 감정적이고 우유부단하다는 오해를 받지만, 내적으로는 신중하다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 30,
    question: "삶의 목표는?",
    optionA: "합리적인 결과를 달성하는 지식이나 업적",
    optionB: "주변 사람들과의 의미 있는 관계를 맺는 것",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  // J vs P (10문항)
  {
    id: 31,
    question: "일정과 정리에 대한 선호는?",
    optionA: "일정을 계획하고 그것을 준수하며, 정리 정돈된 상태에서 편안함을 느낀다",
    optionB: "유연하고 자발적으로 행동하며, 상황에 따라 계획을 변경하는 것을 좋아한다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 32,
    question: "일이 종결될 때까지?",
    optionA: "명확히 종결되고 결정될 때까지 마음이 불편하다",
    optionB: "마감 시간 직전까지 선택의 여지를 열어두는 것을 선호하며 스트레스를 덜 받는다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 33,
    question: "여행 계획은?",
    optionA: "여행을 가기 전에 숙소, 교통편, 방문지 등을 미리 상세하게 정해 놓는다",
    optionB: "여행 중에도 즉흥적인 충동에 따라 일정을 바꾸는 것을 즐긴다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 34,
    question: "규칙에 대한 생각은?",
    optionA: "규칙과 절차를 따르는 것이 일을 효율적으로 처리하는 방법이라고 믿는다",
    optionB: "규칙보다는 자유로운 방식으로 탐색하고 적응하는 것이 더 창의적이라고 생각한다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 35,
    question: "시간 약속에 대해?",
    optionA: "일이나 약속에 늦는 것을 매우 싫어하며, 항상 시간을 엄수하려고 노력한다",
    optionB: "시간 약속에 유연한 편이며, 융통성 있게 상황을 조정하는 것을 선호한다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 36,
    question: "일을 시작할 때?",
    optionA: "일을 시작하기 전에 필요한 모든 것을 계획적으로 준비하는 데 시간을 할애한다",
    optionB: "일단 일을 시작하면서 부족한 부분을 채워나가는 방식을 선호한다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 37,
    question: "결론을 내리는 방식은?",
    optionA: "결론을 빨리 내리고, 결정을 내린 후에는 그에 따라 행동하는 것을 좋아한다",
    optionB: "정보를 계속 수집하고 더 나은 선택지를 찾기 위해 결정을 미루는 경향이 있다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 38,
    question: "작업 환경에 대한 선호는?",
    optionA: "주변 환경이나 작업 공간이 정리되어 있어야 집중이 잘 된다",
    optionB: "다소 흐트러져 있더라도 필요한 물건의 위치만 알면 크게 개의치 않는다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 39,
    question: "예상치 못한 상황에 대해?",
    optionA: "갑작스러운 상황 변화나 급한 일정 변경에 스트레스를 많이 받는다",
    optionB: "예상치 못한 상황 변화나 돌발적인 일에 쉽게 적응하고 흥미를 느낀다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 40,
    question: "만족감을 느끼는 순간은?",
    optionA: "목표를 정하고 마무리 짓는 것에서 큰 만족감을 느낀다",
    optionB: "과정을 즐기고 탐색하는 것 자체에서 만족감을 얻는다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  }
];

// 배열을 랜덤하게 섞는 함수
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 질문을 랜덤하게 섞어서 export
export const questions: Question[] = shuffleArray(baseQuestions);

export function calculateMBTI(answers: Record<number, 'A' | 'B'>): string {
  const scores: Record<string, number> = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  };

  questions.forEach((q) => {
    const answer = answers[q.id];
    if (answer === 'A') {
      scores[q.scoreA]++;
    } else if (answer === 'B') {
      scores[q.scoreB]++;
    }
  });

  const result = 
    (scores.E >= scores.I ? 'E' : 'I') +
    (scores.S >= scores.N ? 'S' : 'N') +
    (scores.T >= scores.F ? 'T' : 'F') +
    (scores.J >= scores.P ? 'J' : 'P');

  return result;
}
