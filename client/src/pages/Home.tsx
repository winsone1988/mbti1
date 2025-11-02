import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import QuestionCard from "@/components/QuestionCard";
import ResultScreen from "@/components/ResultScreen";
import { questions, calculateMBTI } from "@/lib/questions";
import { useToast } from "@/hooks/use-toast";

type Screen = 'welcome' | 'test' | 'result';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B'>>({});
  const [result, setResult] = useState<string>('');
  const { toast } = useToast();

  const handleStart = () => {
    setScreen('test');
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (answer: 'A' | 'B') => {
    const question = questions[currentQuestion];
    const newAnswers = { ...answers, [question.id]: answer };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        const mbtiType = calculateMBTI(newAnswers);
        setResult(mbtiType);
        setScreen('result');
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRestart = () => {
    setScreen('welcome');
    setCurrentQuestion(0);
    setAnswers({});
    setResult('');
  };

  const handleShare = () => {
    const shareText = `나의 MBTI는 ${result}입니다! 당신도 테스트해보세요!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'MBTI 테스트 결과',
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      toast({
        title: "클립보드에 복사되었습니다!",
        description: "결과를 친구들과 공유해보세요.",
      });
    }
  };

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (screen === 'test') {
    const question = questions[currentQuestion];
    return (
      <QuestionCard
        questionNumber={currentQuestion + 1}
        totalQuestions={questions.length}
        question={question.question}
        optionA={question.optionA}
        optionB={question.optionB}
        onAnswer={handleAnswer}
        onBack={handleBack}
        canGoBack={currentQuestion > 0}
      />
    );
  }

  return (
    <ResultScreen
      mbtiType={result}
      onRestart={handleRestart}
      onShare={handleShare}
    />
  );
}
