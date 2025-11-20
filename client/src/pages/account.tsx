import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { 
  User,
  Calendar,
  Target,
  Trophy,
  BookOpen,
  Play,
  Edit,
  Settings,
  Flame,
  TrendingUp,
  Clock,
  Award,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Trash2
} from "lucide-react";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  currentStreak: number;
  longestStreak: number;
  totalStudyDays: number;
  totalHours: number;
  level: number;
  experience: number;
  experienceToNext: number;
  bio: string;
  studyInterests: string[];
}

interface CourseContent {
  id: string;
  title: string;
  type: 'video' | 'article' | 'exercise';
  duration: string;
  createdAt: string;
  views: number;
  likes: number;
  description: string;
  isPublic: boolean;
}

interface TimelineEvent {
  id: string;
  type: 'streak_milestone' | 'goal_completed' | 'challenge_joined' | 'content_created';
  title: string;
  description: string;
  date: string;
  icon: any;
  color: string;
}

interface AccountPageProps {
  user?: UserProfile;
  courseContent?: CourseContent[];
  timeline?: TimelineEvent[];
  onEditProfile?: () => void;
  onCreateContent?: () => void;
  onBack?: () => void;
}

const defaultUser: UserProfile = {
  id: '1',
  name: 'Alex Student',
  email: 'alex@example.com',
  joinDate: '2024-09-15',
  currentStreak: 12,
  longestStreak: 18,
  totalStudyDays: 45,
  totalHours: 87,
  level: 8,
  experience: 2450,
  experienceToNext: 550,
  bio: 'Computer Science student passionate about algorithms and machine learning. Currently preparing for technical interviews while learning React and Node.js.',
  studyInterests: ['Data Structures', 'Machine Learning', 'Web Development', 'System Design']
};

const defaultCourseContent: CourseContent[] = [
  {
    id: '1',
    title: 'Binary Search Tree Implementation',
    type: 'video',
    duration: '15:30',
    createdAt: '2024-12-08',
    views: 23,
    likes: 8,
    description: 'Complete walkthrough of implementing a BST with insert, delete, and search operations',
    isPublic: true
  },
  {
    id: '2',
    title: 'React Hooks Deep Dive',
    type: 'article',
    duration: '12 min read',
    createdAt: '2024-12-05',
    views: 45,
    likes: 15,
    description: 'Comprehensive guide to useState, useEffect, and custom hooks with practical examples',
    isPublic: true
  },
  {
    id: '3',
    title: 'Dynamic Programming Practice Problems',
    type: 'exercise',
    duration: '45 min',
    createdAt: '2024-12-02',
    views: 12,
    likes: 6,
    description: 'Collection of DP problems with step-by-step solutions and complexity analysis',
    isPublic: false
  }
];

const defaultTimeline: TimelineEvent[] = [
  {
    id: '1',
    type: 'streak_milestone',
    title: '🔥 10-Day Streak Achieved!',
    description: 'Reached a 10-day study streak milestone',
    date: '2024-12-10',
    icon: Flame,
    color: 'text-orange-500'
  },
  {
    id: '2',
    type: 'challenge_joined',
    title: 'Joined 30-Day DSA Challenge',
    description: 'Started the data structures and algorithms challenge',
    date: '2024-12-01',
    icon: Trophy,
    color: 'text-purple-500'
  },
  {
    id: '3',
    type: 'goal_completed',
    title: 'Completed React Fundamentals',
    description: 'Finished all modules of the React fundamentals course',
    date: '2024-11-28',
    icon: CheckCircle,
    color: 'text-green-500'
  },
  {
    id: '4',
    type: 'content_created',
    title: 'Created Binary Search Tree Tutorial',
    description: 'Published a comprehensive BST implementation video',
    date: '2024-11-25',
    icon: BookOpen,
    color: 'text-blue-500'
  }
];

export default function AccountPage({ 
  user = defaultUser, 
  courseContent = defaultCourseContent,
  timeline = defaultTimeline,
  onEditProfile,
  onCreateContent,
  onBack
}: AccountPageProps) {
  const [activeGoals] = useState([
    { id: '1', title: 'Complete DSA Course', progress: 75, target: 100, deadline: '2024-12-30' },
    { id: '2', title: 'ML Fundamentals', progress: 40, target: 100, deadline: '2025-01-15' },
    { id: '3', title: 'System Design Study', progress: 20, target: 100, deadline: '2025-02-01' }
  ]);

  // local editable profile state
  const [profile, setProfile] = useState<UserProfile>(user);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [draft, setDraft] = useState<UserProfile>(user);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(undefined);
  const { toast } = useToast();

  // content state and create content dialog
  const [myContent, setMyContent] = useState<CourseContent[]>(courseContent);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newContent, setNewContent] = useState<Pick<CourseContent, "title" | "type" | "duration" | "description" | "isPublic">>({
    title: "",
    type: "video",
    duration: "",
    description: "",
    isPublic: true,
  });

  const experiencePercent = (profile.experience / (profile.experience + profile.experienceToNext)) * 100;

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'article': return BookOpen;
      case 'exercise': return Target;
      default: return BookOpen;
    }
  };

  const getContentBadgeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-500/10 text-red-600';
      case 'article': return 'bg-blue-500/10 text-blue-600';
      case 'exercise': return 'bg-green-500/10 text-green-600';
      default: return 'bg-gray-500/10 text-gray-600';
    }
  };

  return (
    <div className="space-y-6" data-testid="container-account-page">
      {/* Back to home */}
      <div className="flex">
        <Button variant="ghost" className="-ml-2" onClick={() => onBack?.()} data-testid="button-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
      {/* Profile header */}
      <Card data-testid="card-profile-header">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <Avatar className="w-24 h-24" data-testid="avatar-profile">
              {avatarPreview ? (
                <AvatarImage src={avatarPreview} alt={profile.name} />
              ) : (
                <AvatarFallback className="text-2xl">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              )}
            </Avatar>
            
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold" data-testid="text-user-name">{profile.name}</h1>
                  <p className="text-muted-foreground" data-testid="text-user-email">{profile.email}</p>
                  <p className="text-sm text-muted-foreground">
                    Member since {new Date(profile.joinDate).toLocaleDateString()}
                  </p>
                </div>
                <Button onClick={() => { setDraft(profile); setIsEditOpen(true); onEditProfile?.(); }} data-testid="button-edit-profile">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              {/* User level and experience */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Level {profile.level}</span>
                  <span className="text-sm text-muted-foreground">
                    {profile.experience} / {profile.experience + profile.experienceToNext} XP
                  </span>
                </div>
                <Progress value={experiencePercent} className="h-2" data-testid="progress-experience" />
              </div>

              <p className="text-sm" data-testid="text-user-bio">{profile.bio}</p>

              {/* Study interests */}
              <div className="flex flex-wrap gap-2">
                {profile.studyInterests.map((interest, index) => (
                  <Badge key={index} variant="secondary" data-testid={`badge-interest-${index}`}>
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card data-testid="card-current-streak">
          <CardContent className="p-4 text-center">
            <Flame className="w-6 h-6 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-primary">{profile.currentStreak}</div>
            <div className="text-sm text-muted-foreground">Current Streak</div>
          </CardContent>
        </Card>

        <Card data-testid="card-longest-streak">
          <CardContent className="p-4 text-center">
            <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
            <div className="text-2xl font-bold">{profile.longestStreak}</div>
            <div className="text-sm text-muted-foreground">Longest Streak</div>
          </CardContent>
        </Card>

        <Card data-testid="card-total-days">
          <CardContent className="p-4 text-center">
            <Calendar className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{profile.totalStudyDays}</div>
            <div className="text-sm text-muted-foreground">Study Days</div>
          </CardContent>
        </Card>

        <Card data-testid="card-total-hours">
          <CardContent className="p-4 text-center">
            <Clock className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{profile.totalHours}h</div>
            <div className="text-sm text-muted-foreground">Total Hours</div>
          </CardContent>
        </Card>
      </div>

      {/* Main content tabs */}
      <Tabs defaultValue="progress" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="progress" data-testid="tab-progress">Progress</TabsTrigger>
          <TabsTrigger value="content" data-testid="tab-content">My Content</TabsTrigger>
          <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline</TabsTrigger>
          <TabsTrigger value="settings" data-testid="tab-settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="progress" className="space-y-6">
          <Card data-testid="card-active-goals">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeGoals.map((goal) => (
                <div key={goal.id} className="space-y-2" data-testid={`goal-${goal.id}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{goal.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {goal.progress}% complete
                      </span>
                      <Badge variant="outline" className="text-xs">
                        Due {goal.deadline}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                  {goal.progress < 100 && (
                    <p className="text-xs text-muted-foreground">
                      {100 - goal.progress}% remaining to complete
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card data-testid="card-recent-achievements">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { icon: '🔥', title: '10-Day Streak', date: '2024-12-10' },
                  { icon: '🎯', title: 'Goal Achiever', date: '2024-12-05' },
                  { icon: '📚', title: 'Content Creator', date: '2024-11-28' },
                  { icon: '👥', title: 'Community Helper', date: '2024-11-20' }
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div>
                      <div className="font-medium">{achievement.title}</div>
                      <div className="text-sm text-muted-foreground">{achievement.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">My Course Content</h3>
              <p className="text-muted-foreground">Content you've created and shared with the community</p>
            </div>
            <Button onClick={() => { setIsCreateOpen(true); onCreateContent?.(); }} data-testid="button-create-content">
              <BookOpen className="w-4 h-4 mr-2" />
              Create Content
            </Button>
          </div>

          <div className="grid gap-4">
            {myContent.map((content) => {
              const Icon = getContentIcon(content.type);
              return (
                <Card key={content.id} className="hover-elevate" data-testid={`content-${content.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${getContentBadgeColor(content.type)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium" data-testid={`content-title-${content.id}`}>
                              {content.title}
                            </h4>
                            <p className="text-sm text-muted-foreground" data-testid={`content-description-${content.id}`}>
                              {content.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={content.isPublic ? "default" : "secondary"}
                              data-testid={`badge-visibility-${content.id}`}
                            >
                              {content.isPublic ? 'Public' : 'Private'}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {content.type}
                            </Badge>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700" aria-label="Delete" data-testid={`button-delete-content-${content.id}`}>
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete this content?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete "{content.title}" from your profile.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => {
                                    setMyContent((prev) => prev.filter((c) => c.id !== content.id));
                                    toast({ title: "Content deleted", description: `Removed "${content.title}".` });
                                  }}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{content.duration}</span>
                          <span>•</span>
                          <span>{content.views} views</span>
                          <span>•</span>
                          <span>{content.likes} likes</span>
                          <span>•</span>
                          <span>Created {new Date(content.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          <Card data-testid="card-timeline">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Your Learning Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {timeline.map((event, index) => {
                  const Icon = event.icon;
                  return (
                    <div key={event.id} className="flex gap-4" data-testid={`timeline-${event.id}`}>
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${event.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-px h-8 bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium">{event.title}</h4>
                          <span className="text-sm text-muted-foreground">
                            {new Date(event.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card data-testid="card-account-settings">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Account Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Email Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive updates about your progress</div>
                </div>
                <Button variant="outline" size="sm">Configure</Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Privacy Settings</div>
                  <div className="text-sm text-muted-foreground">Control who can see your profile</div>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">Data Export</div>
                  <div className="text-sm text-muted-foreground">Download your study data</div>
                </div>
                <Button variant="outline" size="sm">Export</Button>
              </div>

              <div className="pt-4 border-t">
                <Button variant="destructive" size="sm">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                {avatarPreview ? (
                  <AvatarImage src={avatarPreview} alt={draft.name} />
                ) : (
                  <AvatarFallback>
                    {draft.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                )}
              </Avatar>
              <div>
                <Label htmlFor="avatar">Profile picture</Label>
                <Input id="avatar" type="file" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = URL.createObjectURL(file);
                  setAvatarPreview(url);
                }} />
                <p className="text-xs text-muted-foreground mt-1">PNG or JPG up to 2MB.</p>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={4} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="interests">Study interests (comma separated)</Label>
              <Input id="interests" value={draft.studyInterests.join(', ')} onChange={(e) => setDraft({ ...draft, studyInterests: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditOpen(false); setAvatarPreview(undefined); }}>Cancel</Button>
            <Button onClick={() => {
              setProfile(draft);
              setIsEditOpen(false);
              toast({ title: "Profile updated", description: "Your profile changes have been saved." });
            }}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Content Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create Content</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="cc-title">Title</Label>
              <Input id="cc-title" value={newContent.title} onChange={(e) => setNewContent({ ...newContent, title: e.target.value })} placeholder="e.g., Graph Algorithms Overview" />
            </div>

            <div className="grid gap-2">
              <Label>Type</Label>
              <Select value={newContent.type} onValueChange={(val) => setNewContent({ ...newContent, type: val as CourseContent["type"] })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="article">Article</SelectItem>
                  <SelectItem value="exercise">Exercise</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cc-duration">Duration</Label>
              <Input id="cc-duration" value={newContent.duration} onChange={(e) => setNewContent({ ...newContent, duration: e.target.value })} placeholder="e.g., 12:30 or 10 min read" />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cc-description">Description</Label>
              <Textarea id="cc-description" rows={4} value={newContent.description} onChange={(e) => setNewContent({ ...newContent, description: e.target.value })} placeholder="Brief summary of your content" />
            </div>

            <div className="flex items-center justify-between rounded-md border p-3">
              <div className="space-y-0.5">
                <div className="font-medium">Public</div>
                <div className="text-sm text-muted-foreground">Make this content visible to everyone</div>
              </div>
              <Switch checked={newContent.isPublic} onCheckedChange={(v) => setNewContent({ ...newContent, isPublic: v })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => {
              const trimmedTitle = newContent.title.trim();
              if (!trimmedTitle) {
                toast({ title: "Title is required", description: "Please enter a title for your content." });
                return;
              }
              const id = Date.now().toString();
              const created: CourseContent = {
                id,
                title: trimmedTitle,
                type: newContent.type,
                duration: newContent.duration || "",
                createdAt: new Date().toISOString(),
                views: 0,
                likes: 0,
                description: newContent.description,
                isPublic: newContent.isPublic,
              };
              setMyContent([created, ...myContent]);
              setIsCreateOpen(false);
              setNewContent({ title: "", type: "video", duration: "", description: "", isPublic: true });
              toast({ title: "Content created", description: "Your content has been added to your profile." });
            }}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}