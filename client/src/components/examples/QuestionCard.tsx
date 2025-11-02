import QuestionCard from '../QuestionCard';

export default function QuestionCardExample() {
  return (
    <QuestionCard
      questionNumber={5}
      totalQuestions={16}
      question="주말에 더 선호하는 활동은?"
      optionA="친구들과 함께 활발한 모임을 갖는다"
      optionB="집에서 조용히 책을 읽거나 영화를 본다"
      onAnswer={(answer) => console.log('Answer selected:', answer)}
      onBack={() => console.log('Go back')}
      canGoBack={true}
    />
  );
}
