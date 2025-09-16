import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "./Header";
import StreakCounter from "./StreakCounter";
import VideoUpload from "./VideoUpload";
import StudyGoals from "./StudyGoals";
import ChallengeCard from "./ChallengeCard";
import StreakCalendar from "./StreakCalendar";
import Dashboard from "./Dashboard";
import heroBackgroundImg from "@assets/generated_images/Purple_geometric_hero_background_f9547ace.png";
import emptyStateImg from "@assets/generated_images/Empty_state_illustration_6aa81591.png";
import { 
  Home, 
  Target, 
  Calendar, 
  Trophy, 
  BarChart3,
  Plus,
  Users
} from "lucide-react";

export default function StudyStreakApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(7);

  // todo: remove mock functionality
  const mockChallenges = [
    {
      id: '1',
      title: '30-Day DSA Streak',
      description: 'Solve at least one data structure problem daily for 30 days',
      type: 'streak' as const,
      participants: 12,
      maxParticipants: 20,
      duration: '30 days',
      reward: '🏆 DSA Master Badge',
      isPublic: true,
      isJoined: false,
      creator: 'AlgoMaster',
      endDate: 'Dec 25, 2024'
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
      endDate: 'Feb 15, 2025'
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

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentStreak={currentStreak}
        userName="Alex Student"
        notifications={2}
      />

      <main className="container mx-auto px-4 py-6">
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

        {/* Main content tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5" data-testid="tabs-navigation">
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
                    onView={(id) => console.log('View challenge:', id)}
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
      </main>
    </div>
  );
}