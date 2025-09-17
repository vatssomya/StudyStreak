import VideoFeed from '../VideoFeed';

// todo: remove mock functionality
const mockVideos = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Alex Student',
    challengeId: 'challenge1',
    challengeTitle: '30-Day DSA Challenge',
    videoUrl: '/mock-video-1.mp4',
    thumbnail: '/mock-thumb-1.jpg',
    title: 'Binary Search Implementation - Finally Got It!',
    description: 'After struggling with binary search for days, I finally understood the concept. This video shows my implementation and explains the edge cases I missed.',
    duration: '12:34',
    uploadedAt: '2024-12-10T14:30:00Z',
    likes: 15,
    comments: 3,
    views: 45,
    isLiked: true,
    streakDay: 15,
    tags: ['algorithms', 'binary-search', 'leetcode']
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Sarah Code',
    challengeId: 'challenge2',
    challengeTitle: 'React Learning Journey',
    videoUrl: '/mock-video-2.mp4',
    thumbnail: '/mock-thumb-2.jpg',
    title: 'Building My First React Component Library',
    description: 'Today I started building a reusable component library. Learned about prop types, default props, and component composition.',
    duration: '18:45',
    uploadedAt: '2024-12-09T16:22:00Z',
    likes: 8,
    comments: 5,
    views: 32,
    isLiked: false,
    streakDay: 8,
    tags: ['react', 'components', 'frontend']
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Mike Algorithm',
    challengeId: 'challenge1',
    challengeTitle: '30-Day DSA Challenge',
    videoUrl: '/mock-video-3.mp4',
    thumbnail: '/mock-thumb-3.jpg',
    title: 'Dynamic Programming: Fibonacci Deep Dive',
    description: 'Exploring different approaches to solve Fibonacci - recursive, memoized, and iterative. Performance comparison included!',
    duration: '25:12',
    uploadedAt: '2024-12-08T09:15:00Z',
    likes: 22,
    comments: 8,
    views: 67,
    isLiked: false,
    streakDay: 12,
    tags: ['dynamic-programming', 'fibonacci', 'optimization']
  },
  {
    id: '4',
    userId: 'user4',
    userName: 'Emma Data',
    challengeId: 'challenge3',
    challengeTitle: 'ML Fundamentals',
    videoUrl: '/mock-video-4.mp4',
    thumbnail: '/mock-thumb-4.jpg',
    title: 'Linear Regression from Scratch in Python',
    description: 'Implementing linear regression without using sklearn. Understanding the math behind gradient descent and cost functions.',
    duration: '31:28',
    uploadedAt: '2024-12-07T20:45:00Z',
    likes: 18,
    comments: 6,
    views: 89,
    isLiked: true,
    streakDay: 5,
    tags: ['machine-learning', 'python', 'linear-regression']
  }
];

export default function VideoFeedExample() {
  return (
    <VideoFeed 
      videos={mockVideos}
      title="Community Study Videos"
      showChallengeInfo={true}
      onVideoPlay={(id) => console.log('Play video:', id)}
      onLikeVideo={(id) => console.log('Like video:', id)}
      onCommentVideo={(id) => console.log('Comment on video:', id)}
      onShareVideo={(id) => console.log('Share video:', id)}
      onUserClick={(userId) => console.log('View user profile:', userId)}
      onChallengeClick={(challengeId) => console.log('View challenge:', challengeId)}
    />
  );
}