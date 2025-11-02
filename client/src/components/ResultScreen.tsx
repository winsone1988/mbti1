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
  INTJ: {
    title: "전략가",
    description: "상상력이 풍부하고 전략적인 사고를 하는 완벽주의자입니다. 모든 것에 대한 계획을 가지고 있습니다.",
    strengths: ["전략적 사고", "독립적", "결단력", "객관적", "창의적"],
    weaknesses: ["지나친 분석", "감정 표현 부족", "비판적", "완벽주의"],
    careers: ["과학자", "엔지니어", "전략 기획자", "교수", "변호사"],
    celebrities: [
      { name: "일론 머스크", initials: "EM" },
      { name: "마크 저커버그", initials: "MZ" },
      { name: "크리스토퍼 놀란", initials: "CN" }
    ]
  },
  INFP: {
    title: "중재자",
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
  ESTJ: {
    title: "경영자",
    description: "훌륭한 관리자로서 질서를 중요시하고 전통과 정직을 소중히 여깁니다.",
    strengths: ["조직력", "책임감", "정직함", "헌신적", "실용적"],
    weaknesses: ["융통성 부족", "타인 판단", "감정 표현 어려움"],
    careers: ["경영자", "판사", "교사", "군인", "회계사"],
    celebrities: [
      { name: "미셸 오바마", initials: "MO" },
      { name: "헨리 포드", initials: "HF" },
      { name: "프랭크 시나트라", initials: "FS" }
    ]
  }
};

export default function ResultScreen({ mbtiType, onRestart, onShare }: ResultScreenProps) {
  const data = mbtiData[mbtiType] || mbtiData.ENFP;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-primary text-primary-foreground text-4xl font-bold">
            {mbtiType}
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              당신은 {mbtiType} 입니다!
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              {data.title}
            </p>
          </div>
          <p className="text-lg max-w-2xl mx-auto">
            {data.description}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              variant="outline"
              onClick={onShare}
              data-testid="button-share"
            >
              <Share2 className="w-4 h-4 mr-2" />
              결과 공유하기
            </Button>
            <Button
              onClick={onRestart}
              data-testid="button-restart"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              다시 테스트하기
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">강점</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.strengths.map((strength) => (
                <Badge key={strength} variant="secondary" className="text-sm">
                  {strength}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">약점</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.weaknesses.map((weakness) => (
                <Badge key={weakness} variant="outline" className="text-sm">
                  {weakness}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold">적합한 직업</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.careers.map((career) => (
              <Badge key={career} className="text-sm">
                {career}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold">유명인</h3>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {data.celebrities.map((celeb) => (
              <div key={celeb.name} className="flex flex-col items-center gap-2">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                    {celeb.initials}
                  </AvatarFallback>
                </Avatar>
                <p className="text-sm text-center font-medium">{celeb.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
