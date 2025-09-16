import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Award,
  BookOpen,
  Brain,
  Code,
  Calendar
} from "lucide-react";

interface DashboardStats {
  weeklyHours: number;
  weeklyTarget: number;
  completedGoals: number;
  totalGoals: number;
  streakRecord: number;
  studyDays: number;
  totalDays: number;
  categories: {
    semester: { hours: number; color: string };
    ml: { hours: number; color: string };
    dsa: { hours: number; color: string };
    cp: { hours: number; color: string };
  };
}

interface DashboardProps {
  stats?: DashboardStats;
}

const defaultStats: DashboardStats = {
  weeklyHours: 18,
  weeklyTarget: 25,
  completedGoals: 3,
  totalGoals: 8,
  streakRecord: 15,
  studyDays: 45,
  totalDays: 60,
  categories: {
    semester: { hours: 8, color: 'bg-blue-500' },
    ml: { hours: 5, color: 'bg-purple-500' },
    dsa: { hours: 3, color: 'bg-green-500' },
    cp: { hours: 2, color: 'bg-orange-500' }
  }
};

const categoryIcons = {
  semester: BookOpen,
  ml: Brain,
  dsa: Code,
  cp: Target
};

const categoryNames = {
  semester: 'Semester',
  ml: 'ML/AI',
  dsa: 'DSA',
  cp: 'Competitive Programming'
};

export default function Dashboard({ stats = defaultStats }: DashboardProps) {
  const weeklyProgress = (stats.weeklyHours / stats.weeklyTarget) * 100;
  const goalProgress = (stats.completedGoals / stats.totalGoals) * 100;
  const studyDayProgress = (stats.studyDays / stats.totalDays) * 100;
  
  const totalCategoryHours = Object.values(stats.categories).reduce((sum, cat) => sum + cat.hours, 0);

  return (
    <div className="space-y-6" data-testid="container-dashboard">
      <div>
        <h2 className="text-2xl font-bold mb-2" data-testid="text-dashboard-title">
          Study Dashboard
        </h2>
        <p className="text-muted-foreground">
          Track your progress and stay motivated with detailed insights
        </p>
      </div>

      {/* Key metrics cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Weekly hours */}
        <Card data-testid="card-weekly-hours">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-weekly-hours">
              {stats.weeklyHours}h
            </div>
            <div className="space-y-2">
              <Progress value={weeklyProgress} className="h-2" data-testid="progress-weekly-hours" />
              <p className="text-xs text-muted-foreground">
                {stats.weeklyHours} / {stats.weeklyTarget} hours target
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Goals completion */}
        <Card data-testid="card-goals-completion">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goals Complete</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-goals-completed">
              {stats.completedGoals}/{stats.totalGoals}
            </div>
            <div className="space-y-2">
              <Progress value={goalProgress} className="h-2" data-testid="progress-goals" />
              <p className="text-xs text-muted-foreground">
                {Math.round(goalProgress)}% completion rate
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Streak record */}
        <Card data-testid="card-streak-record">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Streak</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary" data-testid="text-streak-record">
              {stats.streakRecord} days
            </div>
            <p className="text-xs text-muted-foreground">
              Personal record 🔥
            </p>
          </CardContent>
        </Card>

        {/* Study consistency */}
        <Card data-testid="card-study-consistency">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consistency</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2" data-testid="text-consistency-rate">
              {Math.round(studyDayProgress)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.studyDays} of {stats.totalDays} days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category breakdown */}
      <Card data-testid="card-category-breakdown">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Study Time by Category
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(stats.categories).map(([key, category]) => {
            const Icon = categoryIcons[key as keyof typeof categoryIcons];
            const percentage = totalCategoryHours > 0 ? (category.hours / totalCategoryHours) * 100 : 0;
            
            return (
              <div key={key} className="space-y-2" data-testid={`category-${key}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">
                      {categoryNames[key as keyof typeof categoryNames]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium" data-testid={`text-hours-${key}`}>
                      {category.hours}h
                    </span>
                    <Badge variant="secondary" className="text-xs" data-testid={`badge-percentage-${key}`}>
                      {Math.round(percentage)}%
                    </Badge>
                  </div>
                </div>
                <Progress 
                  value={percentage} 
                  className="h-2"
                  data-testid={`progress-category-${key}`}
                />
              </div>
            );
          })}
          
          <div className="pt-2 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total this week</span>
              <span className="font-medium" data-testid="text-total-hours">
                {totalCategoryHours} hours
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick insights */}
      <Card data-testid="card-insights">
        <CardHeader>
          <CardTitle>📊 Weekly Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm">
              <span className="font-medium text-chart-2">Great progress!</span> 
              {' '}You're {weeklyProgress >= 100 ? 'ahead of' : 'on track for'} your weekly goal.
            </p>
          </div>
          
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm">
              <span className="font-medium text-primary">Most focus:</span> 
              {' '}You spent the most time on{' '}
              {categoryNames[
                Object.entries(stats.categories).reduce((a, b) => 
                  stats.categories[a[0] as keyof typeof stats.categories].hours > 
                  stats.categories[b[0] as keyof typeof stats.categories].hours ? a : b
                )[0] as keyof typeof categoryNames
              ]} this week.
            </p>
          </div>
          
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-sm">
              <span className="font-medium text-orange-600">Suggestion:</span> 
              {' '}Try to maintain consistency by studying for at least 1 hour daily.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}