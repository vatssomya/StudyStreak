import ChallengeDetail from '../ChallengeDetail';

// todo: remove mock functionality
const mockChallenge = {
  id: '1',
  title: '30-Day DSA Streak',
  description: 'Solve at least one data structure or algorithm problem every day for 30 days straight. Perfect for coding interview prep!',
  type: 'streak' as const,
  participants: 15,
  maxParticipants: 20,
  duration: '30 days',
  reward: '🏆 DSA Master Badge',
  isPublic: true,
  isJoined: true,
  creator: 'AlgoMaster',
  endDate: '2024-12-31',
  startDate: '2024-12-01',
  rules: [
    'Post a video of your daily problem-solving session',
    'Video must be at least 5 minutes long',
    'Show your code and explain your solution',
    'Must solve problems from LeetCode, HackerRank, or similar platforms',
    'Be respectful and supportive to other participants'
  ],
  userProgress: {
    currentStreak: 12,
    longestStreak: 15,
    totalDays: 18,
    completionRate: 85,
    rank: 3
  }
};

const mockVideos = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Alex Student',
    videoUrl: '/mock-video-1.mp4',
    thumbnail: '/mock-thumb-1.jpg',
    title: 'Binary Tree Traversal - Day 12',
    description: 'Today I solved the binary tree inorder traversal problem. Had some issues with recursion at first but figured it out!',
    duration: '8:32',
    uploadedAt: '2024-12-10T10:30:00Z',
    likes: 5,
    comments: 2,
    isLiked: false,
    streakDay: 12
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Sarah Code',
    videoUrl: '/mock-video-2.mp4',
    thumbnail: '/mock-thumb-2.jpg',
    title: 'Dynamic Programming Journey - Day 11',
    description: 'Tackled the classic coin change problem today. DP is finally starting to click!',
    duration: '12:15',
    uploadedAt: '2024-12-09T14:22:00Z',
    likes: 8,
    comments: 4,
    isLiked: true,
    streakDay: 11
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Mike Algorithm',
    videoUrl: '/mock-video-3.mp4',
    thumbnail: '/mock-thumb-3.jpg',
    title: 'Graph BFS Implementation - Day 10',
    description: 'Implemented breadth-first search from scratch. Debugging the queue operations was tricky!',
    duration: '15:47',
    uploadedAt: '2024-12-08T16:45:00Z',
    likes: 12,
    comments: 6,
    isLiked: false,
    streakDay: 10
  }
];

export default function ChallengeDetailExample() {
  return (
    <ChallengeDetail 
      challenge={mockChallenge}
      videos={mockVideos}
      onBack={() => console.log('Back to challenges')}
      onJoinChallenge={(id) => console.log('Join challenge:', id)}
      onLeaveChallenge={(id) => console.log('Leave challenge:', id)}
      onPostVideo={(file, title, description) => console.log('Post video:', file.name, title, description)}
      onLikeVideo={(videoId) => console.log('Like video:', videoId)}
    />
  );
}