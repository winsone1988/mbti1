import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-8">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="p-3 sm:p-4 rounded-full bg-primary/10">
              <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight px-4">
            나의 MBTI는?
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-lg mx-auto px-4">
            40가지 질문으로 알아보는 당신의 진짜 성격 유형
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:gap-6 px-4">
          <Button 
            size="lg" 
            className="w-full sm:w-auto px-6 sm:px-8 py-6 sm:text-lg rounded-full text-[20px]"
            onClick={onStart}
            data-testid="button-start-test"
          >
            테스트 시작하기
          </Button>
          
          <p className="text-xs sm:text-sm text-muted-foreground">
            10,000+명이 테스트한 질문지
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-12 max-w-xl mx-auto px-4">
          {["정확한 분석", "빠른 결과", "무료 제공", "공유 가능"].map((feature) => (
            <div key={feature} className="p-3 sm:p-4 rounded-lg bg-card/50 border border-card-border">
              <p className="text-sm font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
