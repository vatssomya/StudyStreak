import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoUpload from "./VideoUpload";
import ChallengeSettings from "./ChallengeSettings";
import RewardApproval from "./RewardApproval";
import ParticipantsList from "./ParticipantsList";
import { 
  ArrowLeft,
  Users, 
  Clock, 
  Trophy, 
  Target,
  Calendar,
  Flame,
  Play,
  Heart,
  MessageSquare,
  Share,
  Plus,
  TrendingUp,
  Settings
} from "lucide-react";

interface ChallengeVideo {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  videoUrl: string;
  thumbnail: string;
  title: string;
  description: string;
  duration: string;
  uploadedAt: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  streakDay: number;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'streak' | 'goal' | 'competition';
  participants: number;
  maxParticipants: number;
  duration: string;
  reward: string;
  isPublic: boolean;
  isJoined: boolean;
  creator: string;
  creatorId?: string;
  endDate: string;
  startDate: string;
  rules: string[];
  isAdmin?: boolean;
  monetaryReward?: number;
  subscriptionPrice?: number;
  subscriptionRequired?: boolean;
  approvalRequired?: boolean;
  userProgress: {
    currentStreak: number;
    longestStreak: number;
    totalDays: number;
    completionRate: number;
    rank: number;
  };
}

interface ChallengeDetailProps {
  challenge: Challenge;
  videos?: ChallengeVideo[];
  pendingRewards?: any[];
  participants?: any[];
  onBack?: () => void;
  onJoinChallenge?: (id: string) => void;
  onLeaveChallenge?: (id: string) => void;
  onPostVideo?: (file: File, title: string, description: string) => void;
  onLikeVideo?: (videoId: string) => void;
}

export default function ChallengeDetail({ 
  challenge, 
  videos = [], 
  pendingRewards = [],
  participants = [],
  onBack, 
  onJoinChallenge,
  onLeaveChallenge,
  onPostVideo,
  onLikeVideo 
}: ChallengeDetailProps) {
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<ChallengeVideo | null>(null);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { toast } = useToast();

  const daysUntilEnd = Math.ceil((new Date(challenge.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const progressPercent = (challenge.userProgress.totalDays / parseInt(challenge.duration)) * 100;

  const handleVideoUpload = (file: File) => {
    onPostVideo?.(file, `Day ${challenge.userProgress.totalDays + 1} Progress`, "Today's study session");
    setShowVideoUpload(false);
    console.log('Video posted to challenge:', challenge.id);
  };

  const sortedVideos = [...videos].sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  return (
    <div className="space-y-6" data-testid="container-challenge-detail">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold" data-testid="text-challenge-title">
            {challenge.title}
          </h1>
          <p className="text-muted-foreground" data-testid="text-challenge-description">
            {challenge.description}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {challenge.isAdmin && (
            <Button 
              variant="outline"
              size="icon"
              onClick={() => setShowSettings(true)}
              data-testid="button-settings"
              title="Challenge Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          )}
          {challenge.isJoined ? (
            <Button 
              variant="outline"
              onClick={() => setConfirmLeave(true)}
              data-testid="button-leave-challenge"
            >
              Leave Challenge
            </Button>
          ) : (
            <Button 
              onClick={() => onJoinChallenge?.(challenge.id)}
              data-testid="button-join-challenge"
            >
              Join Challenge
            </Button>
          )}
        </div>
      </div>

      {challenge.isJoined && (
        <ConfirmDialog
          open={confirmLeave}
          title="Leave Challenge"
          description="Are you sure you want to leave this challenge? You will lose your progress for this challenge."
          confirmText={isLeaving ? 'Leaving...' : 'Yes, Leave'}
          cancelText="Cancel"
          isLoading={isLeaving}
          onCancel={() => setConfirmLeave(false)}
          onConfirm={async () => {
            try {
              setIsLeaving(true);
              const res = onLeaveChallenge?.(challenge.id);
              if (res && typeof (res as Promise<any>).then === 'function') {
                await res as Promise<any>;
              }
              toast({ title: 'Left challenge', description: 'You have left the challenge.' });
            } catch (err) {
              console.error('Error leaving challenge:', err);
              toast({ title: 'Could not leave', description: 'Something went wrong while leaving the challenge.' });
            } finally {
              setIsLeaving(false);
              setConfirmLeave(false);
            }
          }}
          cancelTestId="button-cancel-leave"
          confirmTestId="button-confirm-leave"
        />
      )}

      {/* Settings modal */}
      {showSettings && challenge.isAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <Card className="p-6">
              <Tabs defaultValue="settings" className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                  {pendingRewards.length > 0 && (
                    <TabsTrigger value="approvals">
                      Approvals ({pendingRewards.length})
                    </TabsTrigger>
                  )}
                </TabsList>

                <TabsContent value="settings">
                  <ChallengeSettings
                    challengeId={challenge.id}
                    currentRules={challenge.rules}
                    monetaryReward={challenge.monetaryReward || 0}
                    subscriptionPrice={challenge.subscriptionPrice || 0}
                    subscriptionRequired={challenge.subscriptionRequired || false}
                    approvalRequired={challenge.approvalRequired || false}
                    onSaveRules={(rules) => {
                      console.log('Saving rules:', rules);
                      toast({ title: 'Rules updated', description: 'Challenge rules have been saved.' });
                    }}
                    onSaveRewards={(config) => {
                      console.log('Saving rewards:', config);
                      toast({ title: 'Rewards updated', description: 'Reward settings have been saved.' });
                    }}
                    onClose={() => setShowSettings(false)}
                  />
                </TabsContent>

                {pendingRewards.length > 0 && (
                  <TabsContent value="approvals">
                    <RewardApproval
                      challengeId={challenge.id}
                      pendingRewards={pendingRewards}
                      onApproveReward={(rewardId) => {
                        console.log('Approving reward:', rewardId);
                        toast({ title: 'Approved', description: 'Reward has been approved.' });
                      }}
                      onRejectReward={(rewardId) => {
                        console.log('Rejecting reward:', rewardId);
                        toast({ title: 'Rejected', description: 'Reward has been rejected.' });
                      }}
                    />
                  </TabsContent>
                )}
              </Tabs>
            </Card>
          </div>
        </div>
      )}

      {/* Challenge info cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card data-testid="card-participants">
          <CardContent className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">{challenge.participants}</div>
            <div className="text-sm text-muted-foreground">Participants</div>
          </CardContent>
        </Card>

        <Card data-testid="card-time-left">
          <CardContent className="p-4 text-center">
            <Clock className="w-6 h-6 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold">{daysUntilEnd}</div>
            <div className="text-sm text-muted-foreground">Days left</div>
          </CardContent>
        </Card>

        <Card data-testid="card-reward">
          <CardContent className="p-4 text-center">
            <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
            <div className="text-lg font-bold">{challenge.reward}</div>
            <div className="text-sm text-muted-foreground">Reward</div>
          </CardContent>
        </Card>

        <Card data-testid="card-your-rank">
          <CardContent className="p-4 text-center">
            <Target className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">#{challenge.userProgress.rank}</div>
            <div className="text-sm text-muted-foreground">Your rank</div>
          </CardContent>
        </Card>
      </div>

      {/* User progress section */}
      {challenge.isJoined && (
        <Card data-testid="card-user-progress">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="text-current-streak">
                  {challenge.userProgress.currentStreak}
                </div>
                <div className="text-sm text-muted-foreground">Current Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-2" data-testid="text-longest-streak">
                  {challenge.userProgress.longestStreak}
                </div>
                <div className="text-sm text-muted-foreground">Longest Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600" data-testid="text-completion-rate">
                  {Math.round(challenge.userProgress.completionRate)}%
                </div>
                <div className="text-sm text-muted-foreground">Completion Rate</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Challenge Progress</span>
                <span>{challenge.userProgress.totalDays} / {challenge.duration.split(' ')[0]} days</span>
              </div>
              <Progress value={progressPercent} className="h-3" data-testid="progress-challenge" />
            </div>

            <Button 
              className="w-full"
              onClick={() => setShowVideoUpload(true)}
              data-testid="button-post-video"
            >
              <Plus className="w-4 h-4 mr-2" />
              Post Today's Progress Video
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Content tabs */}
      <Tabs defaultValue="feed" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="feed" data-testid="tab-video-feed">Video Feed</TabsTrigger>
          <TabsTrigger value="participants" data-testid="tab-participants">Participants</TabsTrigger>
          <TabsTrigger value="leaderboard" data-testid="tab-leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="rules" data-testid="tab-rules">Rules</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Challenge Video Feed</h3>
            <Badge variant="secondary" data-testid="badge-video-count">
              {videos.length} videos
            </Badge>
          </div>

          {sortedVideos.length === 0 ? (
            <Card className="p-8 text-center" data-testid="card-no-videos">
              <Play className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">No videos yet</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to share your progress!
              </p>
              {challenge.isJoined && (
                <Button onClick={() => setShowVideoUpload(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Post First Video
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid gap-4">
              {sortedVideos.map((video) => (
                <Card key={video.id} className="hover-elevate" data-testid={`card-video-${video.id}`}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Video thumbnail - reels (vertical 9:16) */}
                      <div 
                        className="relative w-28 bg-black rounded-lg overflow-hidden cursor-pointer group"
                        style={{ aspectRatio: '9/16' }}
                        onClick={() => setSelectedVideo(video)}
                        data-testid={`thumbnail-${video.id}`}
                      >
                        {/* Video preview */}
                        <video
                          src={video.videoUrl}
                          className="w-full h-full object-cover"
                          muted
                          playsInline
                          loop
                          preload="metadata"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Play className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                        </div>
                        <Badge 
                          className="absolute bottom-1 right-1 text-xs"
                          variant="secondary"
                        >
                          {video.duration}
                        </Badge>
                      </div>

                      {/* Video info */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium" data-testid={`text-video-title-${video.id}`}>
                              {video.title}
                            </h4>
                            <p className="text-sm text-muted-foreground" data-testid={`text-video-description-${video.id}`}>
                              {video.description}
                            </p>
                          </div>
                          <Badge variant="outline" data-testid={`badge-streak-day-${video.id}`}>
                            Day {video.streakDay}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs">
                                {video.userName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">{video.userName}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(video.uploadedAt).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Video actions */}
                        <div className="flex items-center gap-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className={video.isLiked ? "text-red-500" : ""}
                            onClick={() => {
                              onLikeVideo?.(video.id);
                              console.log('Liked video:', video.id);
                            }}
                            data-testid={`button-like-${video.id}`}
                          >
                            <Heart className={`w-4 h-4 mr-1 ${video.isLiked ? 'fill-current' : ''}`} />
                            {video.likes}
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`button-comment-${video.id}`}>
                            <MessageSquare className="w-4 h-4 mr-1" />
                            {video.comments}
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`button-share-${video.id}`}>
                            <Share className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="participants" className="space-y-4">
          <ParticipantsList
            participants={participants}
            isAdmin={challenge.isAdmin}
            onParticipantClick={(userId) => {
              console.log('View participant:', userId);
            }}
          />
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card data-testid="card-leaderboard">
            <CardHeader>
              <CardTitle>Challenge Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover-elevate">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {i + 1}
                    </div>
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>U{i + 1}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium">User {i + 1}</div>
                      <div className="text-sm text-muted-foreground">{15 - i} day streak</div>
                    </div>
                    <Badge variant={i === 0 ? "default" : "secondary"}>
                      {90 - i * 5}% complete
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <Card data-testid="card-rules">
            <CardHeader>
              <CardTitle>Challenge Rules</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {challenge.rules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-sm">{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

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

      {/* Video player modal */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{selectedVideo.title}</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setSelectedVideo(null)}
                  >
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-black rounded-lg mb-4">
                  <div className="aspect-video flex items-center justify-center text-white">
                    Video Player Placeholder
                  </div>
                </div>
                <p className="text-muted-foreground">{selectedVideo.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}