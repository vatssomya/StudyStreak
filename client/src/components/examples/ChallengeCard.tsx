import ChallengeCard from '../ChallengeCard';

// todo: remove mock functionality
const mockChallenge = {
  id: '1',
  title: '30-Day DSA Streak',
  description: 'Solve at least one data structure or algorithm problem every day for 30 days straight. Perfect for coding interview prep!',
  type: 'streak' as const,
  participants: 12,
  maxParticipants: 20,
  duration: '30 days',
  reward: '🏆 DSA Master Badge',
  isPublic: true,
  isJoined: false,
  creator: 'AlgoMaster',
  endDate: 'Dec 25, 2024'
};

export default function ChallengeCardExample() {
  return (
    <ChallengeCard 
      challenge={mockChallenge}
      onJoin={(id) => console.log('Join challenge:', id)}
      onLeave={(id) => console.log('Leave challenge:', id)}
      onView={(id) => console.log('View challenge:', id)}
    />
  );
}