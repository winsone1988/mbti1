export interface Question {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  scoreA: 'E' | 'S' | 'T' | 'J';
  scoreB: 'I' | 'N' | 'F' | 'P';
}

export const questions: Question[] = [
  {
    id: 1,
    question: "모임에서 당신은?",
    optionA: "먼저 다가가서 대화를 시작한다",
    optionB: "누군가 먼저 말을 걸어주길 기다린다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 2,
    question: "주말에 에너지를 충전하는 방법은?",
    optionA: "친구들과 만나서 활동적으로 시간을 보낸다",
    optionB: "혼자만의 시간을 가지며 조용히 쉰다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 3,
    question: "새로운 사람을 만날 때?",
    optionA: "흥미롭고 즐겁다",
    optionB: "에너지가 소모되고 피곤하다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 4,
    question: "전화 통화와 문자 중에서는?",
    optionA: "전화로 직접 대화하는 게 편하다",
    optionB: "문자로 천천히 생각하며 대화하는 게 좋다",
    dimension: 'EI',
    scoreA: 'E',
    scoreB: 'I'
  },
  {
    id: 5,
    question: "문제 해결 시 중요한 것은?",
    optionA: "지금 당장 확인 가능한 사실과 데이터",
    optionB: "미래의 가능성과 전체적인 의미",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 6,
    question: "새로운 일을 배울 때?",
    optionA: "단계적이고 구체적인 설명을 선호한다",
    optionB: "전체적인 개념과 원리를 먼저 이해하고 싶다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 7,
    question: "대화할 때 더 중요한 것은?",
    optionA: "정확한 사실과 세부 사항",
    optionB: "숨겨진 의미와 상징",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 8,
    question: "일상생활에서 당신은?",
    optionA: "현실적이고 실용적인 선택을 한다",
    optionB: "새로운 방식과 가능성을 상상한다",
    dimension: 'SN',
    scoreA: 'S',
    scoreB: 'N'
  },
  {
    id: 9,
    question: "결정을 내릴 때?",
    optionA: "논리적 분석과 객관적 사실을 우선시한다",
    optionB: "사람들의 감정과 관계를 우선 고려한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 10,
    question: "친구가 힘들어할 때?",
    optionA: "해결책과 조언을 제시한다",
    optionB: "공감하고 감정을 이해해준다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 11,
    question: "비판을 받을 때?",
    optionA: "논리적으로 타당한지 판단한다",
    optionB: "상대방의 의도와 감정을 먼저 생각한다",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 12,
    question: "중요한 선택에서 더 신뢰하는 것은?",
    optionA: "머리 (논리와 이성)",
    optionB: "가슴 (감정과 가치)",
    dimension: 'TF',
    scoreA: 'T',
    scoreB: 'F'
  },
  {
    id: 13,
    question: "일상 생활에서?",
    optionA: "계획을 세우고 그대로 실행하는 게 편하다",
    optionB: "상황에 따라 유연하게 대처하는 게 좋다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 14,
    question: "여행 계획을 세울 때?",
    optionA: "미리 상세한 일정을 계획한다",
    optionB: "대략적인 방향만 정하고 즉흥적으로 움직인다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 15,
    question: "업무나 과제를 할 때?",
    optionA: "마감일 훨씬 전에 미리 끝낸다",
    optionB: "마감 직전에 집중해서 끝낸다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  },
  {
    id: 16,
    question: "방 정리는?",
    optionA: "항상 깔끔하게 정돈되어 있다",
    optionB: "필요할 때만 정리한다",
    dimension: 'JP',
    scoreA: 'J',
    scoreB: 'P'
  }
];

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
