import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Brain, 
  Code, 
  Target, 
  Plus,
  Calendar,
  Clock
} from "lucide-react";

interface StudyGoal {
  id: string;
  title: string;
  category: 'semester' | 'ml' | 'dsa' | 'cp';
  progress: number;
  target: number;
  unit: string;
  deadline: string;
  description: string;
}

interface StudyGoalsProps {
  goals?: StudyGoal[];
  onAddGoal?: () => void;
  onUpdateGoal?: (id: string, progress: number) => void;
}

const categoryIcons = {
  semester: BookOpen,
  ml: Brain,
  dsa: Code,
  cp: Target
};

const categoryColors = {
  semester: 'bg-blue-500/10 text-blue-600 border-blue-200',
  ml: 'bg-purple-500/10 text-purple-600 border-purple-200',
  dsa: 'bg-green-500/10 text-green-600 border-green-200',
  cp: 'bg-orange-500/10 text-orange-600 border-orange-200'
};

export default function StudyGoals({ goals = [], onAddGoal, onUpdateGoal }: StudyGoalsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredGoals = selectedCategory === 'all' 
    ? goals 
    : goals.filter(goal => goal.category === selectedCategory);

  const categories = [
    { id: 'all', name: 'All Goals', count: goals.length },
    { id: 'semester', name: 'Semester', count: goals.filter(g => g.category === 'semester').length },
    { id: 'ml', name: 'ML/AI', count: goals.filter(g => g.category === 'ml').length },
    { id: 'dsa', name: 'DSA', count: goals.filter(g => g.category === 'dsa').length },
    { id: 'cp', name: 'CP', count: goals.filter(g => g.category === 'cp').length }
  ];

  return (
    <div className="space-y-6" data-testid="container-study-goals">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold" data-testid="text-goals-title">Study Goals</h2>
          <p className="text-muted-foreground">Track your learning progress across different subjects</p>
        </div>
        <Button onClick={onAddGoal} data-testid="button-add-goal">
          <Plus className="w-4 h-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            data-testid={`button-filter-${category.id}`}
          >
            {category.name}
            {category.count > 0 && (
              <Badge variant="secondary" className="ml-2 px-1.5 py-0 text-xs">
                {category.count}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Goals grid */}
      {filteredGoals.length === 0 ? (
        <Card className="p-8 text-center" data-testid="card-no-goals">
          <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">No goals yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first study goal to start tracking progress
          </p>
          <Button onClick={onAddGoal} data-testid="button-add-first-goal">
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Goal
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredGoals.map((goal) => {
            const Icon = categoryIcons[goal.category];
            const progressPercent = (goal.progress / goal.target) * 100;
            
            return (
              <Card key={goal.id} className="hover-elevate" data-testid={`card-goal-${goal.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${categoryColors[goal.category]}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg" data-testid={`text-goal-title-${goal.id}`}>
                          {goal.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground" data-testid={`text-goal-description-${goal.id}`}>
                          {goal.description}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className="capitalize"
                      data-testid={`badge-category-${goal.id}`}
                    >
                      {goal.category}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium" data-testid={`text-goal-progress-${goal.id}`}>
                        {goal.progress} / {goal.target} {goal.unit}
                      </span>
                    </div>
                    <Progress 
                      value={progressPercent} 
                      className="h-2"
                      data-testid={`progress-goal-${goal.id}`}
                    />
                    <div className="text-xs text-muted-foreground text-right">
                      {Math.round(progressPercent)}% complete
                    </div>
                  </div>

                  {/* Deadline */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Deadline: {goal.deadline}</span>
                  </div>

                  {/* Action button */}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      const newProgress = Math.min(goal.progress + 1, goal.target);
                      onUpdateGoal?.(goal.id, newProgress);
                      console.log(`Updated goal ${goal.id} progress to ${newProgress}`);
                    }}
                    disabled={goal.progress >= goal.target}
                    data-testid={`button-update-goal-${goal.id}`}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    {goal.progress >= goal.target ? 'Completed!' : 'Log Progress'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}