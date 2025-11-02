import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Share2, RotateCcw, Lightbulb, Heart, Users, Briefcase } from "lucide-react";

interface ResultScreenProps {
  mbtiType: string;
  onRestart: () => void;
  onShare: () => void;
}

const mbtiData: Record<string, {
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  celebrities: { name: string; initials: string }[];
}> = {
  ENFP: {
    title: "재기발랄한 활동가",
    description: "열정적이고 창의적이며 사교적인 자유로운 영혼입니다. 항상 웃을 이유를 찾을 수 있습니다.",
    strengths: ["창의적", "열정적", "소통 능력", "긍정적", "호기심 많음", "유연함"],
    weaknesses: ["산만함", "과도한 낙관", "규칙 싫어함", "집중력 부족"],
    careers: ["작가", "배우", "상담사", "교사", "마케터", "기업가"],
    celebrities: [
      { name: "로빈 윌리엄스", initials: "RW" },
      { name: "엘렌 드제너러스", initials: "ED" },
      { name: "윌 스미스", initials: "WS" }
    ]
  },
  ENFJ: {
    title: "언변능숙한 지도자",
    description: "카리스마 넘치고 영감을 주는 지도자로 청중을 사로잡습니다.",
    strengths: ["카리스마", "이타적", "소통 능력", "설득력", "열정적"],
    weaknesses: ["지나친 이상주의", "과도한 희생", "비판에 민감"],
    careers: ["교사", "상담사", "코치", "정치인", "HR 전문가"],
    celebrities: [
      { name: "오프라 윈프리", initials: "OW" },
      { name: "넬슨 만델라", initials: "NM" },
      { name: "버락 오바마", initials: "BO" }
    ]
  },
  ENTP: {
    title: "논쟁을 즐기는 변론가",
    description: "똑똑하고 호기심 많은 사색가로 지적 도전을 즐깁니다.",
    strengths: ["논리적", "창의적", "박식함", "카리스마", "열정적"],
    weaknesses: ["논쟁적", "민감함", "체계성 부족", "실행력 부족"],
    careers: ["변호사", "엔지니어", "기업가", "발명가", "컨설턴트"],
    celebrities: [
      { name: "토마스 에디슨", initials: "TE" },
      { name: "세라 실버만", initials: "SS" },
      { name: "애덤 새비지", initials: "AS" }
    ]
  },
  ENTJ: {
    title: "대담한 통솔자",
    description: "대담하고 상상력이 풍부한 강한 의지의 지도자입니다.",
    strengths: ["리더십", "전략적", "결단력", "효율적", "자신감"],
    weaknesses: ["완고함", "무감각함", "참을성 부족", "오만함"],
    careers: ["CEO", "경영자", "변호사", "사업가", "정치인"],
    celebrities: [
      { name: "스티브 잡스", initials: "SJ" },
      { name: "마거릿 대처", initials: "MT" },
      { name: "나폴레옹", initials: "NB" }
    ]
  },
  INFP: {
    title: "열정적인 중재자",
    description: "이상주의적이고 충성스러운 자신의 가치관과 중요한 사람들을 위한 헌신적인 사람입니다.",
    strengths: ["공감 능력", "창의적", "이상주의", "헌신적", "개방적"],
    weaknesses: ["지나친 이상주의", "자기 비판적", "실용성 부족"],
    careers: ["작가", "상담사", "예술가", "심리학자", "디자이너"],
    celebrities: [
      { name: "윌리엄 셰익스피어", initials: "WS" },
      { name: "조니 뎁", initials: "JD" },
      { name: "오드리 헵번", initials: "AH" }
    ]
  },
  INFJ: {
    title: "선의의 옹호자",
    description: "조용하고 신비로우며 영감을 주는 이상주의자입니다.",
    strengths: ["통찰력", "공감 능력", "헌신적", "창의적", "결단력"],
    weaknesses: ["완벽주의", "번아웃", "비공개적", "민감함"],
    careers: ["상담사", "작가", "심리학자", "교사", "사회복지사"],
    celebrities: [
      { name: "마틴 루터 킹", initials: "MK" },
      { name: "넬슨 만델라", initials: "NM" },
      { name: "마더 테레사", initials: "MT" }
    ]
  },
  INTP: {
    title: "논리적인 사색가",
    description: "혁신적인 발명가로 지식에 대한 끊임없는 갈증을 가지고 있습니다.",
    strengths: ["분석적", "독창적", "객관적", "상상력", "논리적"],
    weaknesses: ["사교성 부족", "둔감함", "산만함", "완벽주의"],
    careers: ["과학자", "프로그래머", "철학자", "수학자", "연구원"],
    celebrities: [
      { name: "알버트 아인슈타인", initials: "AE" },
      { name: "빌 게이츠", initials: "BG" },
      { name: "아이작 뉴턴", initials: "IN" }
    ]
  },
  INTJ: {
    title: "용의주도한 전략가",
    description: "상상력이 풍부하고 전략적인 사고를 하는 완벽주의자입니다.",
    strengths: ["전략적 사고", "독립적", "결단력", "객관적", "창의적"],
    weaknesses: ["지나친 분석", "감정 표현 부족", "비판적", "완벽주의"],
    careers: ["과학자", "엔지니어", "전략 기획자", "교수", "변호사"],
    celebrities: [
      { name: "일론 머스크", initials: "EM" },
      { name: "마크 저커버그", initials: "MZ" },
      { name: "크리스토퍼 놀란", initials: "CN" }
    ]
  },
  ESFP: {
    title: "자유로운 영혼의 연예인",
    description: "즉흥적이고 열정적이며 활기찬 연예인입니다.",
    strengths: ["사교적", "낙천적", "실용적", "관찰력", "대담함"],
    weaknesses: ["쉽게 지루함", "갈등 회피", "장기 계획 부족"],
    careers: ["연예인", "영업사원", "이벤트 기획자", "디자이너", "요리사"],
    celebrities: [
      { name: "마릴린 먼로", initials: "MM" },
      { name: "엘튼 존", initials: "EJ" },
      { name: "제이미 올리버", initials: "JO" }
    ]
  },
  ESFJ: {
    title: "사교적인 외교관",
    description: "배려심이 많고 사교적이며 인기 있는 사람입니다.",
    strengths: ["친절함", "책임감", "협력적", "충성심", "조직력"],
    weaknesses: ["비판에 민감", "변화 거부", "타인 의존"],
    careers: ["간호사", "교사", "사회복지사", "이벤트 기획자", "영업"],
    celebrities: [
      { name: "테일러 스위프트", initials: "TS" },
      { name: "빌 클린턴", initials: "BC" },
      { name: "제니퍼 가너", initials: "JG" }
    ]
  },
  ESTP: {
    title: "모험을 즐기는 사업가",
    description: "똑똑하고 에너지 넘치며 매우 지각력이 뛰어난 사람입니다.",
    strengths: ["대담함", "실용적", "사교적", "직접적", "지각력"],
    weaknesses: ["참을성 부족", "위험 감수", "체계성 부족", "민감함 부족"],
    careers: ["기업가", "영업", "운동선수", "소방관", "탐정"],
    celebrities: [
      { name: "어니스트 헤밍웨이", initials: "EH" },
      { name: "도널드 트럼프", initials: "DT" },
      { name: "마돈나", initials: "MD" }
    ]
  },
  ESTJ: {
    title: "엄격한 관리자",
    description: "훌륭한 관리자로서 질서를 중요시하고 전통과 정직을 소중히 여깁니다.",
    strengths: ["조직력", "책임감", "정직함", "헌신적", "실용적"],
    weaknesses: ["융통성 부족", "타인 판단", "감정 표현 어려움"],
    careers: ["경영자", "판사", "교사", "군인", "회계사"],
    celebrities: [
      { name: "미셸 오바마", initials: "MO" },
      { name: "헨리 포드", initials: "HF" },
      { name: "프랭크 시나트라", initials: "FS" }
    ]
  },
  ISFP: {
    title: "호기심 많은 예술가",
    description: "유연하고 매력적인 예술가로 항상 새로운 것을 탐험할 준비가 되어 있습니다.",
    strengths: ["창의적", "열정적", "호기심", "예술적", "개방적"],
    weaknesses: ["스트레스에 약함", "독립성 과다", "예측 불가", "경쟁 회피"],
    careers: ["예술가", "디자이너", "음악가", "사진가", "요리사"],
    celebrities: [
      { name: "마이클 잭슨", initials: "MJ" },
      { name: "브리트니 스피어스", initials: "BS" },
      { name: "프린스", initials: "PR" }
    ]
  },
  ISFJ: {
    title: "용감한 수호자",
    description: "헌신적이고 따뜻한 수호자로 사랑하는 사람을 보호할 준비가 되어 있습니다.",
    strengths: ["지원적", "신뢰성", "인내심", "헌신적", "실용적"],
    weaknesses: ["과도한 겸손", "변화 거부", "비판 회피", "과부하"],
    careers: ["간호사", "교사", "사서", "회계사", "관리자"],
    celebrities: [
      { name: "비욘세", initials: "BY" },
      { name: "케이트 미들턴", initials: "KM" },
      { name: "마더 테레사", initials: "MT" }
    ]
  },
  ISTP: {
    title: "만능 재주꾼",
    description: "대담하고 실용적인 실험가로 모든 도구를 다루는 달인입니다.",
    strengths: ["실용적", "창의적", "자발적", "합리적", "침착함"],
    weaknesses: ["고집", "둔감함", "사생활 중시", "쉽게 지루함"],
    careers: ["엔지니어", "정비사", "파일럿", "운동선수", "형사"],
    celebrities: [
      { name: "클린트 이스트우드", initials: "CE" },
      { name: "톰 크루즈", initials: "TC" },
      { name: "브루스 리", initials: "BL" }
    ]
  },
  ISTJ: {
    title: "청렴결백한 논리주의자",
    description: "실용적이고 사실에 기반한 신뢰할 수 있는 사람입니다.",
    strengths: ["정직함", "헌신적", "침착함", "책임감", "실용적"],
    weaknesses: ["고집", "둔감함", "규칙 고수", "비난 수용 어려움"],
    careers: ["회계사", "변호사", "의사", "군인", "경찰"],
    celebrities: [
      { name: "조지 워싱턴", initials: "GW" },
      { name: "워런 버핏", initials: "WB" },
      { name: "안젤라 메르켈", initials: "AM" }
    ]
  }
};

export default function ResultScreen({ mbtiType, onRestart, onShare }: ResultScreenProps) {
  const data = mbtiData[mbtiType] || mbtiData.ENFP;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4 sm:p-6 lg:p-8 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        <div className="text-center space-y-4 sm:space-y-6 px-4">
          <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-primary text-primary-foreground text-3xl sm:text-4xl font-bold">
            {mbtiType}
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 break-keep">
              당신은 {mbtiType} 입니다!
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground break-keep">
              {data.title}
            </p>
          </div>
          <p className="text-base sm:text-lg max-w-2xl mx-auto break-keep leading-relaxed">
            {data.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="outline"
              onClick={onShare}
              data-testid="button-share"
              className="w-full sm:w-auto"
            >
              <Share2 className="w-4 h-4 mr-2" />
              결과 공유하기
            </Button>
            <Button
              onClick={onRestart}
              data-testid="button-restart"
              className="w-full sm:w-auto"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              다시 테스트하기
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold">강점</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.strengths.map((strength) => (
                <Badge key={strength} variant="secondary" className="text-xs sm:text-sm">
                  {strength}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <h3 className="text-lg sm:text-xl font-semibold">약점</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.weaknesses.map((weakness) => (
                <Badge key={weakness} variant="outline" className="text-xs sm:text-sm">
                  {weakness}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <h3 className="text-lg sm:text-xl font-semibold">적합한 직업</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.careers.map((career) => (
              <Badge key={career} className="text-xs sm:text-sm">
                {career}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <h3 className="text-lg sm:text-xl font-semibold">유명인</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {data.celebrities.map((celeb) => (
              <div key={celeb.name} className="flex flex-col items-center gap-2">
                <Avatar className="w-14 h-14 sm:w-16 sm:h-16">
                  <AvatarFallback className="text-base sm:text-lg font-semibold bg-primary/10 text-primary">
                    {celeb.initials}
                  </AvatarFallback>
                </Avatar>
                <p className="text-xs sm:text-sm text-center font-medium break-keep">{celeb.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
