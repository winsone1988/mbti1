import ResultScreen from '../ResultScreen';

export default function ResultScreenExample() {
  return (
    <ResultScreen
      mbtiType="ENFP"
      onRestart={() => console.log('Restart test')}
      onShare={() => console.log('Share result')}
    />
  );
}
