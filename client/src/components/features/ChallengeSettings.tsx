import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Plus, Save, DollarSign, Lock } from "lucide-react";

interface ChallengeSettingsProps {
  challengeId: string;
  currentRules?: string[];
  monetaryReward?: number;
  subscriptionPrice?: number;
  subscriptionRequired?: boolean;
  approvalRequired?: boolean;
  onSaveRules?: (rules: string[]) => void;
  onSaveRewards?: (config: {
    monetaryReward: number;
    subscriptionPrice: number;
    subscriptionRequired: boolean;
    approvalRequired: boolean;
  }) => void;
  onClose?: () => void;
}

export default function ChallengeSettings({
  challengeId,
  currentRules = [],
  monetaryReward = 0,
  subscriptionPrice = 0,
  subscriptionRequired = false,
  approvalRequired = false,
  onSaveRules,
  onSaveRewards,
  onClose,
}: ChallengeSettingsProps) {
  // Rules management
  const [rules, setRules] = useState<string[]>(currentRules);
  const [newRule, setNewRule] = useState("");

  // Reward/subscription settings
  const [isMonetary, setIsMonetary] = useState(monetaryReward > 0);
  const [monetaryAmount, setMonetaryAmount] = useState(monetaryReward.toString());
  const [hasSubscription, setHasSubscription] = useState(subscriptionRequired);
  const [subscriptionCost, setSubscriptionCost] = useState(subscriptionPrice.toString());
  const [needsApproval, setNeedsApproval] = useState(approvalRequired);

  const addRule = () => {
    if (newRule.trim()) {
      setRules([...rules, newRule.trim()]);
      setNewRule("");
    }
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  const handleSaveRules = () => {
    onSaveRules?.(rules);
  };

  const handleSaveRewards = () => {
    onSaveRewards?.({
      monetaryReward: isMonetary ? parseFloat(monetaryAmount) || 0 : 0,
      subscriptionPrice: hasSubscription ? parseFloat(subscriptionCost) || 0 : 0,
      subscriptionRequired: hasSubscription,
      approvalRequired: needsApproval,
    });
  };

  return (
    <div className="space-y-4">
      <Tabs defaultValue="rules" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rules">Rules</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="approval">Approval</TabsTrigger>
        </TabsList>

        {/* Rules Tab */}
        <TabsContent value="rules" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Challenge Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Define the rules participants must follow to complete this challenge.
              </p>

              {/* Current rules list */}
              {rules.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Current Rules:</p>
                  <ul className="space-y-2">
                    {rules.map((rule, index) => (
                      <li key={index} className="flex items-start gap-2 p-2 bg-muted rounded">
                        <span className="text-sm flex-1">{index + 1}. {rule}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeRule(index)}
                          data-testid={`button-remove-rule-${index}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Add new rule */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Add New Rule</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter a rule..."
                    value={newRule}
                    onChange={(e) => setNewRule(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addRule();
                      }
                    }}
                    data-testid="input-new-rule"
                  />
                  <Button
                    onClick={addRule}
                    size="sm"
                    data-testid="button-add-rule"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Button onClick={handleSaveRules} className="w-full" data-testid="button-save-rules">
                <Save className="w-4 h-4 mr-2" />
                Save Rules
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rewards Tab */}
        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Rewards & Monetization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Monetary Reward */}
              <div className="space-y-3 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="monetaryReward"
                    checked={isMonetary}
                    onChange={(e) => setIsMonetary(e.target.checked)}
                    data-testid="checkbox-monetary-reward"
                  />
                  <label htmlFor="monetaryReward" className="text-sm font-medium cursor-pointer">
                    <DollarSign className="w-4 h-4 inline mr-1" />
                    Enable Monetary Reward
                  </label>
                </div>
                {isMonetary && (
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Reward Amount ($)</label>
                    <Input
                      type="number"
                      placeholder="100"
                      value={monetaryAmount}
                      onChange={(e) => setMonetaryAmount(e.target.value)}
                      step="0.01"
                      min="0"
                      data-testid="input-monetary-amount"
                    />
                  </div>
                )}
              </div>

              {/* Subscription/Entry Fee */}
              <div className="space-y-3 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="subscriptionRequired"
                    checked={hasSubscription}
                    onChange={(e) => setHasSubscription(e.target.checked)}
                    data-testid="checkbox-subscription-required"
                  />
                  <label htmlFor="subscriptionRequired" className="text-sm font-medium cursor-pointer">
                    <Lock className="w-4 h-4 inline mr-1" />
                    Require Entry Subscription/Fee
                  </label>
                </div>
                {hasSubscription && (
                  <div className="space-y-1">
                    <label className="text-xs text-muted-foreground">Entry Fee ($)</label>
                    <Input
                      type="number"
                      placeholder="9.99"
                      value={subscriptionCost}
                      onChange={(e) => setSubscriptionCost(e.target.value)}
                      step="0.01"
                      min="0"
                      data-testid="input-subscription-cost"
                    />
                    <p className="text-xs text-muted-foreground">
                      Participants can redeem this fee if they complete the challenge
                    </p>
                  </div>
                )}
              </div>

              <Button onClick={handleSaveRewards} className="w-full" data-testid="button-save-rewards">
                <Save className="w-4 h-4 mr-2" />
                Save Reward Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Approval Tab */}
        <TabsContent value="approval" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Approval Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Configure how rewards and badges are approved for participants.
              </p>

              <div className="space-y-3 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="approvalRequired"
                    checked={needsApproval}
                    onChange={(e) => setNeedsApproval(e.target.checked)}
                    data-testid="checkbox-approval-required"
                  />
                  <label htmlFor="approvalRequired" className="text-sm font-medium cursor-pointer">
                    Require Admin Approval for Rewards/Badges
                  </label>
                </div>
                <p className="text-xs text-muted-foreground ml-6">
                  When enabled, you will review and approve badges and rewards before participants receive them.
                </p>
              </div>

              <Button onClick={handleSaveRewards} className="w-full" data-testid="button-save-approval">
                <Save className="w-4 h-4 mr-2" />
                Save Approval Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {onClose && (
        <Button variant="outline" onClick={onClose} className="w-full">
          Close Settings
        </Button>
      )}
    </div>
  );
}
