import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Check, X, Medal, DollarSign } from "lucide-react";

interface PendingReward {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'badge' | 'monetary';
  title: string;
  description: string;
  amount?: number; // for monetary rewards
  completedOn: string;
  requestedAt: string;
}

interface RewardApprovalProps {
  challengeId: string;
  pendingRewards?: PendingReward[];
  onApproveReward?: (rewardId: string) => void | Promise<void>;
  onRejectReward?: (rewardId: string) => void | Promise<void>;
}

export default function RewardApproval({
  challengeId,
  pendingRewards = [],
  onApproveReward,
  onRejectReward,
}: RewardApprovalProps) {
  const [approving, setApproving] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<string | null>(null);

  const handleApprove = async (rewardId: string) => {
    try {
      setApproving(rewardId);
      const res = onApproveReward?.(rewardId);
      if (res && typeof (res as unknown as Promise<any>).then === 'function') {
        await (res as unknown as Promise<any>);
      }
      console.log('Reward approved:', rewardId);
    } catch (err) {
      console.error('Error approving reward:', err);
    } finally {
      setApproving(null);
    }
  };

  const handleReject = async (rewardId: string) => {
    try {
      setRejecting(rewardId);
      const res = onRejectReward?.(rewardId);
      if (res && typeof (res as unknown as Promise<any>).then === 'function') {
        await (res as unknown as Promise<any>);
      }
      console.log('Reward rejected:', rewardId);
    } catch (err) {
      console.error('Error rejecting reward:', err);
    } finally {
      setRejecting(null);
    }
  };

  if (pendingRewards.length === 0) {
    return (
      <Card data-testid="card-no-pending-rewards">
        <CardContent className="p-8 text-center">
          <Medal className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">No Pending Approvals</h3>
          <p className="text-muted-foreground">
            All reward requests have been processed
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4" data-testid="container-reward-approval">
      <h3 className="text-lg font-semibold">Pending Approvals ({pendingRewards.length})</h3>

      {pendingRewards.map((reward) => (
        <Card key={reward.id} className="hover-elevate" data-testid={`card-reward-${reward.id}`}>
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              {/* User info */}
              <div className="flex items-center gap-3 flex-1">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {reward.userName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{reward.userName}</p>
                  <p className="text-xs text-muted-foreground">
                    Requested {new Date(reward.requestedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Reward info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {reward.type === 'badge' ? (
                    <Medal className="w-4 h-4 text-yellow-500" />
                  ) : (
                    <DollarSign className="w-4 h-4 text-green-500" />
                  )}
                  <h4 className="font-medium text-sm">{reward.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {reward.type === 'badge' ? 'Badge' : 'Monetary'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{reward.description}</p>
                {reward.amount && (
                  <p className="text-sm font-semibold">Amount: ${reward.amount.toFixed(2)}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Completed: {new Date(reward.completedOn).toLocaleDateString()}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleReject(reward.id)}
                  disabled={rejecting === reward.id || approving === reward.id}
                  data-testid={`button-reject-reward-${reward.id}`}
                >
                  {rejecting === reward.id ? (
                    <span className="text-xs">Rejecting...</span>
                  ) : (
                    <>
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline ml-1">Reject</span>
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleApprove(reward.id)}
                  disabled={approving === reward.id || rejecting === reward.id}
                  data-testid={`button-approve-reward-${reward.id}`}
                >
                  {approving === reward.id ? (
                    <span className="text-xs">Approving...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span className="hidden sm:inline ml-1">Approve</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
