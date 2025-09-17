import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "./Header";
import StreakCounter from "./StreakCounter";
import VideoUpload from "./VideoUpload";
import StudyGoals from "./StudyGoals";
import ChallengeCard from "./ChallengeCard";
import ChallengeDetail from "./ChallengeDetail";
import StreakCalendar from "./StreakCalendar";
import Dashboard from "./Dashboard";
import AccountPage from "./AccountPage";
import VideoFeed from "./VideoFeed";
import ProgressTimeline from "./ProgressTimeline";
import heroBackgroundImg from "@assets/generated_images/Purple_geometric_hero_background_f9547ace.png";
import emptyStateImg from "@assets/generated_images/Empty_state_illustration_6aa81591.png";
import { 
  Home, 
  Target, 
  Calendar, 
  Trophy, 
  BarChart3,
  Plus,
  Users,
  Play,
  User
} from "lucide-react";

export default function StudyStreakApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currentView, setCurrentView] = useState<'main' | 'challenge-detail' | 'account'>('main');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(7);

  // todo: remove mock functionality
  const mockChallenges = [
    {
      id: '1',
      title: '30-Day DSA Streak',
      description: 'Solve at least one data structure problem daily for 30 days',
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
        'Post a daily video of your problem-solving session',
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
    },
    {
      id: '2',
      title: 'ML Study Group',
      description: 'Complete Andrew Ng\'s ML course together with weekly check-ins',
      type: 'goal' as const,
      participants: 8,
      maxParticipants: 15,
      duration: '12 weeks',
      reward: '🎓 ML Certificate',
      isPublic: true,
      isJoined: true,
      creator: 'DataScienceGuru',
      endDate: '2025-02-15',
      startDate: '2024-11-15',
      rules: [
        'Complete weekly assignments on time',
        'Participate in weekly discussion forums',
        'Submit final project by deadline',
        'Help fellow students when possible'
      ],
      userProgress: {
        currentStreak: 8,
        longestStreak: 10,
        totalDays: 35,
        completionRate: 78,
        rank: 5
      }
    }
  ];

  const mockChallengeVideos = [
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
    }
  ];

  const mockVideoFeed = [
    {
      id: '1',
      userId: 'user1',
      userName: 'Alex Student',
      challengeId: '1',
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
      challengeId: '2',
      challengeTitle: 'ML Study Group',
      videoUrl: '/mock-video-2.mp4',
      thumbnail: '/mock-thumb-2.jpg',
      title: 'Linear Regression from Scratch',
      description: 'Implementing linear regression without sklearn. Understanding the math behind gradient descent.',
      duration: '25:12',
      uploadedAt: '2024-12-09T16:22:00Z',
      likes: 22,
      comments: 8,
      views: 67,
      isLiked: false,
      streakDay: 8,
      tags: ['machine-learning', 'python', 'linear-regression']
    }
  ];

  const mockStudyLogs = [
    { date: '2024-12-10', hasLog: true, streakDay: 7, isToday: true },
    { date: '2024-12-09', hasLog: true, streakDay: 6, isToday: false },
    { date: '2024-12-08', hasLog: true, streakDay: 5, isToday: false },
    { date: '2024-12-07', hasLog: true, streakDay: 4, isToday: false },
    { date: '2024-12-06', hasLog: true, streakDay: 3, isToday: false },
    { date: '2024-12-05', hasLog: true, streakDay: 2, isToday: false },
    { date: '2024-12-04', hasLog: true, streakDay: 1, isToday: false }
  ];

  const mockGoals = [
    {
      id: '1',
      title: 'Complete Data Structures Course',
      category: 'dsa' as const,
      progress: 12,
      target: 20,
      unit: 'chapters',
      deadline: 'Dec 15, 2024',
      description: 'Master fundamental data structures and algorithms'
    },
    {
      id: '2',
      title: 'Semester Calculus',
      category: 'semester' as const,
      progress: 8,
      target: 15,
      unit: 'topics',
      deadline: 'Nov 30, 2024',
      description: 'Complete all calculus modules for semester exam'
    }
  ];

  const handleVideoUpload = (file: File) => {
    console.log('Video uploaded:', file.name);
    setShowVideoUpload(false);
    // Simulate streak increment
    setCurrentStreak(prev => prev + 1);
  };

  const handleChallengeView = (challengeId: string) => {
    setSelectedChallengeId(challengeId);
    setCurrentView('challenge-detail');
    console.log('Viewing challenge:', challengeId);
  };

  const handleAccountView = () => {
    setCurrentView('account');
    console.log('Viewing account page');
  };

  const handleBackToMain = () => {
    setCurrentView('main');
    setSelectedChallengeId(null);
    console.log('Back to main view');
  };

  const getSelectedChallenge = () => {
    return mockChallenges.find(c => c.id === selectedChallengeId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentStreak={currentStreak}
        userName="Alex Student"
        notifications={2}
        onProfileClick={handleAccountView}
      />

      <main className="container mx-auto px-4 py-6">
        {currentView === 'main' && (
          <>
            {/* Hero section */}
            <div 
              className="relative rounded-2xl overflow-hidden mb-8 p-8 text-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroBackgroundImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
              data-testid="section-hero"
            >
              <div className="relative z-10 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-hero-title">
                  Keep Your Study Streak Alive! 🔥
                </h1>
                <p className="text-xl mb-6 text-white/90" data-testid="text-hero-subtitle">
                  Track your daily study progress, set goals, and challenge friends
                </p>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                  onClick={() => setShowVideoUpload(true)}
                  data-testid="button-hero-cta"
                >
                  📹 Log Today's Session
                </Button>
              </div>
            </div>
          </>
        )}

        {/* Video upload modal */}
        {showVideoUpload && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="w-full max-w-md">
              <VideoUpload 
                onVideoUpload={handleVideoUpload}
                onCancel={() => setShowVideoUpload(false)}
              />
            </div>
          </div>
        )}

        {/* Conditional rendering based on current view */}
        {currentView === 'challenge-detail' && selectedChallengeId && (
          <ChallengeDetail
            challenge={getSelectedChallenge()!}
            videos={mockChallengeVideos}
            onBack={handleBackToMain}
            onJoinChallenge={(id) => console.log('Join challenge:', id)}
            onLeaveChallenge={(id) => console.log('Leave challenge:', id)}
            onPostVideo={(file, title, description) => {
              console.log('Post video to challenge:', file.name, title, description);
              handleVideoUpload(file);
            }}
            onLikeVideo={(videoId) => console.log('Like video:', videoId)}
          />
        )}

        {currentView === 'account' && (
          <AccountPage 
            onEditProfile={() => console.log('Edit profile')}
            onCreateContent={() => console.log('Create content')}
          />
        )}

        {/* Main content tabs */}
        {currentView === 'main' && (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6" data-testid="tabs-navigation">
              <TabsTrigger value="dashboard" className="flex items-center gap-2" data-testid="tab-dashboard">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="goals" className="flex items-center gap-2" data-testid="tab-goals">
                <Target className="w-4 h-4" />
                <span className="hidden sm:inline">Goals</span>
              </TabsTrigger>
              <TabsTrigger value="calendar" className="flex items-center gap-2" data-testid="tab-calendar">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Calendar</span>
              </TabsTrigger>
              <TabsTrigger value="challenges" className="flex items-center gap-2" data-testid="tab-challenges">
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Challenges</span>
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2" data-testid="tab-videos">
                <Play className="w-4 h-4" />
                <span className="hidden sm:inline">Videos</span>
              </TabsTrigger>
              <TabsTrigger value="streak" className="flex items-center gap-2" data-testid="tab-streak">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Streak</span>
              </TabsTrigger>
            </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <Dashboard />
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <StudyGoals 
              goals={mockGoals}
              onAddGoal={() => console.log('Add goal clicked')}
            />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <StreakCalendar 
              studyLogs={mockStudyLogs}
              onDayClick={(date) => console.log('Day clicked:', date)}
            />
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold" data-testid="text-challenges-title">Study Challenges</h2>
                  <p className="text-muted-foreground">Join challenges to stay motivated and compete with friends</p>
                </div>
                <Button data-testid="button-create-challenge">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Challenge
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {mockChallenges.map((challenge) => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    onJoin={(id) => console.log('Join challenge:', id)}
                    onLeave={(id) => console.log('Leave challenge:', id)}
                    onView={handleChallengeView}
                  />
                ))}
              </div>

              {/* Empty state for no challenges */}
              <div className="text-center py-12">
                <img 
                  src={emptyStateImg} 
                  alt="No challenges" 
                  className="w-32 h-32 mx-auto mb-4 opacity-50"
                />
                <p className="text-muted-foreground">
                  Looking for more challenges? Check back later or create your own!
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <VideoFeed 
              videos={mockVideoFeed}
              title="Community Study Videos"
              showChallengeInfo={true}
              onVideoPlay={(id) => console.log('Play video:', id)}
              onLikeVideo={(id) => console.log('Like video:', id)}
              onCommentVideo={(id) => console.log('Comment on video:', id)}
              onShareVideo={(id) => console.log('Share video:', id)}
              onUserClick={(userId) => console.log('View user profile:', userId)}
              onChallengeClick={handleChallengeView}
            />
          </TabsContent>

          <TabsContent value="streak" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main streak counter */}
              <div className="lg:col-span-2">
                <StreakCounter
                  currentStreak={currentStreak}
                  bestStreak={15}
                  totalDays={45}
                  onLogVideo={() => setShowVideoUpload(true)}
                />
              </div>

              {/* Quick stats sidebar */}
              <div className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 rounded-lg bg-muted/50 text-center" data-testid="card-weekly-stats">
                    <div className="text-2xl font-bold text-primary">18h</div>
                    <div className="text-sm text-muted-foreground">This week</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center" data-testid="card-goal-stats">
                    <div className="text-2xl font-bold text-chart-2">3/8</div>
                    <div className="text-sm text-muted-foreground">Goals completed</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50 text-center" data-testid="card-challenge-stats">
                    <div className="text-2xl font-bold text-orange-600">2</div>
                    <div className="text-sm text-muted-foreground">Active challenges</div>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => console.log('Invite friends clicked')}
                  data-testid="button-invite-friends"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Invite Friends
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        )}
      </main>
    </div>
  );
}