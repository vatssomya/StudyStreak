import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, TrendingUp } from "lucide-react";

interface Participant {
  id: string;
  name: string;
  avatar?: string;
  completionRate: number;
  currentStreak: number;
  rank: number;
  joinedDate: string;
  lastActiveDate?: string;
}

interface ParticipantsListProps {
  participants?: Participant[];
  isAdmin?: boolean;
  onParticipantClick?: (userId: string) => void;
}

export default function ParticipantsList({
  participants = [],
  isAdmin = false,
  onParticipantClick,
}: ParticipantsListProps) {
  if (participants.length === 0) {
    return (
      <Card className="p-8 text-center" data-testid="card-no-participants">
        <Trophy className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-medium mb-2">No participants yet</h3>
        <p className="text-muted-foreground">
          Be the first to join this challenge!
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4" data-testid="container-participants">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Participants ({participants.length})</h3>
        {isAdmin && (
          <Badge variant="secondary">Admin View</Badge>
        )}
      </div>

      <div className="grid gap-3">
        {participants.map((participant, index) => (
          <Card
            key={participant.id}
            className="hover-elevate cursor-pointer transition-all"
            onClick={() => onParticipantClick?.(participant.id)}
            data-testid={`card-participant-${participant.id}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Rank badge */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center font-bold text-sm">
                    #{participant.rank}
                  </div>
                </div>

                {/* User info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        {participant.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{participant.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Joined {new Date(participant.joinedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center">
                      <TrendingUp className="w-4 h-4 text-orange-500" />
                      <span className="font-semibold">{participant.currentStreak}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Streak</p>
                  </div>

                  <div className="text-center">
                    <div className="font-semibold">{participant.completionRate}%</div>
                    <p className="text-xs text-muted-foreground">Complete</p>
                  </div>

                  {participant.lastActiveDate && (
                    <div className="text-center">
                      <Badge variant="outline" className="text-xs">
                        Active today
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
