import StreakCounter from '../StreakCounter';

export default function StreakCounterExample() {
  return (
    <StreakCounter 
      currentStreak={7}
      bestStreak={12}
      totalDays={45}
      onLogVideo={() => console.log('Log video triggered')}
    />
  );
}