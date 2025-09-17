import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle,
  Circle,
  Clock,
  Target,
  Calendar,
  Trophy,
  BookOpen,
  Play,
  Award,
  Flame,
  AlertTriangle
} from "lucide-react";

interface TimelineItem {
  id: string;
  type: 'milestone' | 'deadline' | 'achievement' | 'goal' | 'streak' | 'content';
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in_progress' | 'upcoming' | 'overdue';
  progress?: number;
  target?: number;
  points?: number;
  challengeId?: string;
  goalId?: string;
  priority: 'low' | 'medium' | 'high';
}

interface ProgressTimelineProps {
  items?: TimelineItem[];
  title?: string;
  showCompleted?: boolean;
  onItemClick?: (item: TimelineItem) => void;
  onMarkComplete?: (itemId: string) => void;
}

const defaultItems: TimelineItem[] = [
  {
    id: '1',
    type: 'deadline',
    title: 'Complete DSA Chapter 5',
    description: 'Finish binary trees and BST problems',
    date: '2024-12-15',
    status: 'upcoming',
    progress: 75,
    target: 100,
    priority: 'high'
  },
  {
    id: '2',
    type: 'milestone',
    title: '15-Day Study Streak',
    description: 'Maintain daily study sessions for 15 days',
    date: '2024-12-12',
    status: 'in_progress',
    progress: 12,
    target: 15,
    points: 500,
    priority: 'medium'
  },
  {
    id: '3',
    type: 'achievement',
    title: 'First Video Tutorial',
    description: 'Create and publish first study video',
    date: '2024-12-08',
    status: 'completed',
    points: 100,
    priority: 'low'
  },
  {
    id: '4',
    type: 'goal',
    title: 'React Fundamentals Course',
    description: 'Complete all modules and build final project',
    date: '2024-12-20',
    status: 'in_progress',
    progress: 60,
    target: 100,
    priority: 'high'
  },
  {
    id: '5',
    type: 'deadline',
    title: 'Submit ML Project',
    description: 'Complete and submit the linear regression project',
    date: '2024-12-10',
    status: 'overdue',
    priority: 'high'
  }
];

export default function ProgressTimeline({
  items = defaultItems,
  title = "Progress Timeline",
  showCompleted = true,
  onItemClick,
  onMarkComplete
}: ProgressTimelineProps) {
  const getStatusIcon = (status: string, type: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'milestone':
        return Flame;
      case 'deadline':
        return Calendar;
      case 'achievement':
        return Award;
      case 'goal':
        return Target;
      case 'streak':
        return Flame;
      case 'content':
        return BookOpen;
      default:
        return Circle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800';
      case 'in_progress':
        return 'border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800';
      case 'overdue':
        return 'border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800';
      default:
        return 'border-border bg-muted/50';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive" className="text-xs">High</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="text-xs">Medium</Badge>;
      case 'low':
        return <Badge variant="outline" className="text-xs">Low</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Tomorrow';
    if (diffInDays === -1) return 'Yesterday';
    if (diffInDays < 0) return `${Math.abs(diffInDays)} days ago`;
    if (diffInDays <= 7) return `In ${diffInDays} days`;
    return date.toLocaleDateString();
  };

  const filteredItems = showCompleted 
    ? items 
    : items.filter(item => item.status !== 'completed');

  const sortedItems = [...filteredItems].sort((a, b) => {
    // Sort by status priority, then by date
    const statusPriority = { overdue: 0, in_progress: 1, upcoming: 2, completed: 3 };
    const statusDiff = statusPriority[a.status] - statusPriority[b.status];
    if (statusDiff !== 0) return statusDiff;
    
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  return (
    <div className="space-y-4" data-testid="container-progress-timeline">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              {title}
            </CardTitle>
            <Badge variant="secondary" data-testid="badge-timeline-count">
              {filteredItems.length} items
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {sortedItems.length === 0 ? (
            <div className="text-center py-8" data-testid="empty-timeline">
              <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">No timeline items</h3>
              <p className="text-muted-foreground">
                Your progress timeline will appear here as you create goals and milestones
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedItems.map((item, index) => {
                const TypeIcon = getTypeIcon(item.type);
                const isLast = index === sortedItems.length - 1;
                
                return (
                  <div key={item.id} className="relative" data-testid={`timeline-item-${item.id}`}>
                    {/* Timeline connector line */}
                    {!isLast && (
                      <div className="absolute left-6 top-12 w-px h-8 bg-border" />
                    )}
                    
                    <div 
                      className={`flex gap-4 p-4 rounded-lg border transition-colors hover-elevate cursor-pointer ${getStatusColor(item.status)}`}
                      onClick={() => {
                        onItemClick?.(item);
                        console.log('Timeline item clicked:', item.title);
                      }}
                    >
                      {/* Status icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        {getStatusIcon(item.status, item.type)}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <TypeIcon className="w-4 h-4 text-muted-foreground" />
                              <h4 className="font-medium" data-testid={`text-title-${item.id}`}>
                                {item.title}
                              </h4>
                              {getPriorityBadge(item.priority)}
                            </div>
                            <p className="text-sm text-muted-foreground" data-testid={`text-description-${item.id}`}>
                              {item.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span data-testid={`text-date-${item.id}`}>
                              {formatDate(item.date)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Progress bar for in-progress items */}
                        {item.status === 'in_progress' && item.progress !== undefined && item.target && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{item.progress} / {item.target}</span>
                            </div>
                            <Progress 
                              value={(item.progress / item.target) * 100} 
                              className="h-2"
                              data-testid={`progress-${item.id}`}
                            />
                          </div>
                        )}
                        
                        {/* Points for achievements */}
                        {item.points && (
                          <div className="flex items-center gap-1 text-sm">
                            <Trophy className="w-4 h-4 text-yellow-500" />
                            <span className="text-yellow-600 font-medium">+{item.points} XP</span>
                          </div>
                        )}
                        
                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-2">
                          {item.status === 'in_progress' && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkComplete?.(item.id);
                                console.log('Mark complete:', item.id);
                              }}
                              data-testid={`button-complete-${item.id}`}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Mark Complete
                            </Button>
                          )}
                          
                          {item.type === 'content' && (
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log('View content:', item.id);
                              }}
                              data-testid={`button-view-content-${item.id}`}
                            >
                              <Play className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          )}
                          
                          {(item.challengeId || item.goalId) && (
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log('View related item:', item.challengeId || item.goalId);
                              }}
                              data-testid={`button-view-related-${item.id}`}
                            >
                              <Target className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}