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
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <div className="max-w-3xl w-full space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>질문 {questionNumber}/{totalQuestions}</span>
            <span>{Math.round(progress)}% 완료</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>

        <Card className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-medium text-center mb-12">
            {question}
          </h2>

          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full min-h-24 text-lg font-normal hover:scale-[1.02] transition-transform p-6 rounded-2xl"
              onClick={() => onAnswer('A')}
              data-testid="button-option-a"
            >
              {optionA}
            </Button>
            <Button
              variant="outline"
              className="w-full min-h-24 text-lg font-normal hover:scale-[1.02] transition-transform p-6 rounded-2xl"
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
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              이전 질문
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
