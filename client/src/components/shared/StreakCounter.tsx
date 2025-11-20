import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, Calendar, Target } from "lucide-react";

interface StreakCounterProps {
  currentStreak: number;
  bestStreak: number;
  totalDays: number;
  onLogVideo: () => void;
}

export default function StreakCounter({ currentStreak, bestStreak, totalDays, onLogVideo }: StreakCounterProps) {
  const progressPercent = Math.min((currentStreak / 30) * 100, 100);

  return (
    <Card className="p-8 text-center relative overflow-hidden" data-testid="card-streak-counter">
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10" />
      
      <div className="relative z-10">
        {/* Main streak counter */}
        <div className="mb-6">
          <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
            {/* Circular progress background */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="hsl(var(--border))"
                strokeWidth="3"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="hsl(var(--chart-2))"
                strokeWidth="3"
                fill="none"
                strokeDasharray={`${progressPercent * 2.83} ${283 - (progressPercent * 2.83)}`}
                className="transition-all duration-500"
              />
            </svg>
            
            {/* Flame icon and number */}
            <div className="flex flex-col items-center">
              <Flame className="w-8 h-8 text-primary mb-1" data-testid="icon-flame" />
              <span className="text-3xl font-bold text-primary" data-testid="text-current-streak">
                {currentStreak}
              </span>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2" data-testid="text-streak-title">
            Day Study Streak!
          </h2>
          <p className="text-muted-foreground" data-testid="text-streak-description">
            Keep going, you're doing amazing!
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Target className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Best Streak</span>
            </div>
            <span className="text-xl font-semibold" data-testid="text-best-streak">{bestStreak}</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Days</span>
            </div>
            <span className="text-xl font-semibold" data-testid="text-total-days">{totalDays}</span>
          </div>
        </div>

        {/* Action button */}
        <Button 
          size="lg" 
          className="w-full"
          onClick={onLogVideo}
          data-testid="button-log-video"
        >
          📹 Log Today's Study Session
        </Button>

        {/* Progress to next milestone */}
        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress to 30-day milestone</span>
            <Badge variant="secondary" data-testid="badge-progress">
              {Math.min(currentStreak, 30)}/30
            </Badge>
          </div>
          <div className="mt-2 w-full bg-border rounded-full h-2">
            <div 
              className="bg-chart-2 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
              data-testid="progress-milestone"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}