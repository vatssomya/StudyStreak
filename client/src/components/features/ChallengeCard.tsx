import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  Clock, 
  Trophy, 
  Target,
  Calendar,
  Flame
} from "lucide-react";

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
  startDate?: string;
  rules?: string[];
  isAdmin?: boolean;
  monetaryReward?: number;
  subscriptionPrice?: number;
  subscriptionRequired?: boolean;
  approvalRequired?: boolean;
}

interface ChallengeCardProps {
  challenge: Challenge;
  onJoin?: (id: string) => void;
  onLeave?: (id: string) => void;
  onView?: (id: string) => void;
}

const typeIcons = {
  streak: Flame,
  goal: Target,
  competition: Trophy
};

const typeColors = {
  streak: 'bg-orange-500/10 text-orange-600 border-orange-200',
  goal: 'bg-blue-500/10 text-blue-600 border-blue-200',
  competition: 'bg-purple-500/10 text-purple-600 border-purple-200'
};

export default function ChallengeCard({ challenge, onJoin, onLeave, onView }: ChallengeCardProps) {
  const Icon = typeIcons[challenge.type];
  const participationPercent = (challenge.participants / challenge.maxParticipants) * 100;
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const { toast } = useToast();

  return (
    <Card className="hover-elevate" data-testid={`card-challenge-${challenge.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${typeColors[challenge.type]}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-lg" data-testid={`text-challenge-title-${challenge.id}`}>
                {challenge.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Created by {challenge.creator}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant={challenge.isPublic ? "secondary" : "outline"}
              data-testid={`badge-visibility-${challenge.id}`}
            >
              {challenge.isPublic ? 'Public' : 'Private'}
            </Badge>
            <Badge 
              variant="outline" 
              className="capitalize"
              data-testid={`badge-type-${challenge.id}`}
            >
              {challenge.type}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground" data-testid={`text-challenge-description-${challenge.id}`}>
          {challenge.description}
        </p>

        {/* Challenge stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span data-testid={`text-participants-${challenge.id}`}>
              {challenge.participants}/{challenge.maxParticipants} joined
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span data-testid={`text-duration-${challenge.id}`}>
              {challenge.duration}
            </span>
          </div>
        </div>

        {/* Participation progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Spots filled</span>
            <span>{Math.round(participationPercent)}%</span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${participationPercent}%` }}
              data-testid={`progress-participation-${challenge.id}`}
            />
          </div>
        </div>

        {/* Reward */}
        <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
          <Trophy className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium" data-testid={`text-reward-${challenge.id}`}>
            Reward: {challenge.reward}
          </span>
        </div>

        {/* End date */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Ends {challenge.endDate}</span>
        </div>

        {/* Participants preview */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Participants:</span>
          <div className="flex -space-x-2">
            {Array.from({ length: Math.min(challenge.participants, 4) }).map((_, i) => (
              <Avatar key={i} className="w-6 h-6 border-2 border-background">
                <AvatarFallback className="text-xs">
                  {String.fromCharCode(65 + i)}
                </AvatarFallback>
              </Avatar>
            ))}
            {challenge.participants > 4 && (
              <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                +{challenge.participants - 4}
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          {challenge.isJoined ? (
            <>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onView?.(challenge.id)}
                className="flex-1"
                data-testid={`button-view-challenge-${challenge.id}`}
              >
                View Progress
              </Button>
              <>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setConfirmLeave(true)}
                  data-testid={`button-leave-challenge-${challenge.id}`}
                >
                  Leave
                </Button>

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
                      const res = onLeave?.(challenge.id);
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
                  cancelTestId={`button-cancel-leave-${challenge.id}`}
                  confirmTestId={`button-confirm-leave-${challenge.id}`}
                />
              </>
            </>
          ) : (
            <Button 
              size="sm"
              onClick={() => {
                onJoin?.(challenge.id);
                console.log(`Joined challenge ${challenge.id}`);
              }}
              disabled={challenge.participants >= challenge.maxParticipants}
              className="w-full"
              data-testid={`button-join-challenge-${challenge.id}`}
            >
              {challenge.participants >= challenge.maxParticipants ? 'Full' : 'Join Challenge'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}