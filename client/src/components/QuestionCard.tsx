import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft } from "lucide-react";

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  optionA: string;
  optionB: string;
  onAnswer: (answer: 'A' | 'B') => void;
  onBack?: () => void;
  canGoBack: boolean;
}

export default function QuestionCard({
  questionNumber,
  totalQuestions,
  question,
  optionA,
  optionB,
  onAnswer,
  onBack,
  canGoBack
}: QuestionCardProps) {
  const progress = ((questionNumber - 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4 sm:p-6">
      <div className="max-w-3xl w-full space-y-4 sm:space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
            <span>질문 {questionNumber}/{totalQuestions}</span>
            <span>{Math.round(progress)}% 완료</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>

        <Card className="p-6 sm:p-8 md:p-10">
          <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-center mb-8 sm:mb-10 md:mb-12 break-keep leading-relaxed">
            {question}
          </h2>

          <div className="space-y-3 sm:space-y-4">
            <Button
              variant="outline"
              className="w-full min-h-20 sm:min-h-24 text-base sm:text-lg font-normal hover:scale-[1.02] transition-transform p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl justify-start text-left break-keep leading-relaxed"
              onClick={() => onAnswer('A')}
              data-testid="button-option-a"
            >
              {optionA}
            </Button>
            <Button
              variant="outline"
              className="w-full min-h-20 sm:min-h-24 text-base sm:text-lg font-normal hover:scale-[1.02] transition-transform p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl justify-start text-left break-keep leading-relaxed"
              onClick={() => onAnswer('B')}
              data-testid="button-option-b"
            >
              {optionB}
            </Button>
          </div>
        </Card>

        {canGoBack && (
          <div className="flex justify-center">
            <Button
              variant="ghost"
              onClick={onBack}
              data-testid="button-back"
              className="text-sm sm:text-base"
            >
              <ChevronLeft className="w-4 h-4 mr-1 sm:mr-2" />
              이전 질문
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
