import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10">
              <Sparkles className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            나의 MBTI는?
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto">
            40가지 질문으로 알아보는 당신의 진짜 성격 유형
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <Button 
            size="lg" 
            className="px-8 py-6 text-lg rounded-full"
            onClick={onStart}
            data-testid="button-start-test"
          >
            테스트 시작하기
          </Button>
          
          <p className="text-sm text-muted-foreground">
            10,000+명이 테스트한 질문지
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-xl mx-auto">
          {["정확한 분석", "빠른 결과", "무료 제공", "공유 가능"].map((feature) => (
            <div key={feature} className="p-4 rounded-lg bg-card/50 border border-card-border">
              <p className="text-sm font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
