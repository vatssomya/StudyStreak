import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { X, Plus, Save, DollarSign, Lock, AlertCircle, CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface CreateChallengeFormProps {
  onSubmit?: (challengeData: {
    title: string;
    description: string;
    type: 'streak' | 'goal' | 'competition';
    duration: string;
    startDate: string;
    endDate: string;
    maxParticipants: number;
    reward: string;
    isPublic: boolean;
    rules: string[];
    monetaryReward: number;
    subscriptionPrice: number;
    subscriptionRequired: boolean;
    approvalRequired: boolean;
  }) => void;
  onCancel?: () => void;
}

export default function CreateChallengeForm({
  onSubmit,
  onCancel,
}: CreateChallengeFormProps) {
  // Basic info
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<'streak' | 'goal' | 'competition'>('streak');
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)); // 30 days from now
  const [maxParticipants, setMaxParticipants] = useState("50");
  const [reward, setReward] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  // Rules
  const [rules, setRules] = useState<string[]>([]);
  const [newRule, setNewRule] = useState("");

  // Monetization
  const [isMonetary, setIsMonetary] = useState(false);
  const [monetaryAmount, setMonetaryAmount] = useState("");
  const [hasSubscription, setHasSubscription] = useState(false);
  const [subscriptionCost, setSubscriptionCost] = useState("");
  const [needsApproval, setNeedsApproval] = useState(false);

  const [errors, setErrors] = useState<string[]>([]);

  const addRule = () => {
    if (newRule.trim()) {
      setRules([...rules, newRule.trim()]);
      setNewRule("");
    }
  };

  const removeRule = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: string[] = [];
    
    if (!title.trim()) newErrors.push("Challenge title is required");
    if (!description.trim()) newErrors.push("Challenge description is required");
    if (!startDate) newErrors.push("Start date is required");
    if (!endDate) newErrors.push("End date is required");
    if (startDate && endDate && startDate >= endDate) newErrors.push("End date must be after start date");
    if (rules.length === 0) newErrors.push("Add at least one challenge rule");
    if (!reward.trim()) newErrors.push("Reward description is required");
    if (isMonetary && !monetaryAmount) newErrors.push("Enter monetary reward amount");
    if (hasSubscription && !subscriptionCost) newErrors.push("Enter subscription cost");

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const getDurationDays = () => {
    if (!startDate || !endDate) return "0";
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    return days.toString();
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const challengeData = {
      title: title.trim(),
      description: description.trim(),
      type,
      duration: `${getDurationDays()} days`,
      startDate: startDate ? format(startDate, 'yyyy-MM-dd') : '',
      endDate: endDate ? format(endDate, 'yyyy-MM-dd') : '',
      maxParticipants: parseInt(maxParticipants) || 50,
      reward: reward.trim(),
      isPublic,
      rules,
      monetaryReward: isMonetary ? parseFloat(monetaryAmount) || 0 : 0,
      subscriptionPrice: hasSubscription ? parseFloat(subscriptionCost) || 0 : 0,
      subscriptionRequired: hasSubscription,
      approvalRequired: needsApproval,
    };

    onSubmit?.(challengeData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" data-testid="container-create-challenge">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create New Challenge</CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Set up your study challenge with rules, rewards, and monetization options
          </p>
        </CardHeader>
      </Card>

      {/* Error Messages */}
      {errors.length > 0 && (
        <Card className="border-red-500 bg-red-50 dark:bg-red-950">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-medium text-red-900 dark:text-red-100">
                  Please fix the following errors:
                </p>
                <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
                  {errors.map((error, i) => (
                    <li key={i}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="rules">Rules</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="monetization">Monetization</TabsTrigger>
        </TabsList>

        {/* Basic Info Tab */}
        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Challenge Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Challenge Title *</label>
                <Input
                  placeholder="e.g., 30-Day Python Mastery Challenge"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  data-testid="input-challenge-title"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description *</label>
                <Textarea
                  placeholder="Describe your challenge..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  data-testid="input-challenge-description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Challenge Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'streak' | 'goal' | 'competition')}
                    className="w-full px-3 py-2 rounded-lg border bg-background"
                    data-testid="select-challenge-type"
                  >
                    <option value="streak">Streak Challenge</option>
                    <option value="goal">Goal Challenge</option>
                    <option value="competition">Competition</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration (Auto-calculated)</label>
                  <div className="px-3 py-2 rounded-lg border bg-muted/50 text-sm">
                    {getDurationDays()} days
                  </div>
                </div>
              </div>

              {/* Date Range Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date *</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        data-testid="button-start-date"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, 'MMM dd, yyyy') : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">End Date *</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        data-testid="button-end-date"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, 'MMM dd, yyyy') : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        disabled={(date) => startDate ? date <= startDate : false}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Participants</label>
                  <Input
                    type="number"
                    placeholder="e.g., 50"
                    value={maxParticipants}
                    onChange={(e) => setMaxParticipants(e.target.value)}
                    min="1"
                    data-testid="input-max-participants"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Visibility</label>
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      id="isPublic"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                      data-testid="checkbox-public"
                    />
                    <label htmlFor="isPublic" className="text-sm cursor-pointer">
                      Public (everyone can see & join)
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Main Reward *</label>
                <Input
                  placeholder="e.g., Python Expert Badge"
                  value={reward}
                  onChange={(e) => setReward(e.target.value)}
                  data-testid="input-reward"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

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

              {/* Current rules */}
              {rules.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Current Rules:</p>
                  <ul className="space-y-2">
                    {rules.map((rule, index) => (
                      <li key={index} className="flex items-start gap-2 p-3 bg-muted rounded">
                        <span className="font-semibold text-sm min-w-6">{index + 1}.</span>
                        <span className="text-sm flex-1">{rule}</span>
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

              {/* Add rule */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Add New Rule *</label>
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., Study for at least 1 hour daily"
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
                <p className="text-xs text-muted-foreground">
                  Press Enter or click the + button to add a rule. You need at least 1 rule.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rewards Tab */}
        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Rewards & Recognition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Set up rewards and recognition for participants who complete the challenge.
              </p>

              <div className="space-y-3 p-4 bg-muted/50 rounded-lg border">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="monetaryReward"
                    checked={isMonetary}
                    onChange={(e) => setIsMonetary(e.target.checked)}
                    data-testid="checkbox-monetary-reward"
                  />
                  <div className="flex-1">
                    <label htmlFor="monetaryReward" className="text-sm font-medium cursor-pointer block">
                      <DollarSign className="w-4 h-4 inline mr-1" />
                      Give Monetary Reward
                    </label>
                    <p className="text-xs text-muted-foreground mt-1">
                      Participants who complete will receive cash reward
                    </p>
                  </div>
                </div>

                {isMonetary && (
                  <div className="ml-6 space-y-2">
                    <label className="text-sm font-medium">Reward Amount ($)</label>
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

              <div className="space-y-3 p-4 bg-muted/50 rounded-lg border">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="approvalRequired"
                    checked={needsApproval}
                    onChange={(e) => setNeedsApproval(e.target.checked)}
                    data-testid="checkbox-approval-required"
                  />
                  <div className="flex-1">
                    <label htmlFor="approvalRequired" className="text-sm font-medium cursor-pointer block">
                      Require Admin Approval
                    </label>
                    <p className="text-xs text-muted-foreground mt-1">
                      You will manually review and approve each participant's completion before giving reward
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Monetization Tab */}
        <TabsContent value="monetization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Monetization Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Optional: Charge participants an entry fee that they can redeem upon completion.
              </p>

              <div className="space-y-3 p-4 bg-muted/50 rounded-lg border">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="subscriptionRequired"
                    checked={hasSubscription}
                    onChange={(e) => setHasSubscription(e.target.checked)}
                    data-testid="checkbox-subscription-required"
                  />
                  <div className="flex-1">
                    <label htmlFor="subscriptionRequired" className="text-sm font-medium cursor-pointer block">
                      <Lock className="w-4 h-4 inline mr-1" />
                      Require Entry Fee/Subscription
                    </label>
                    <p className="text-xs text-muted-foreground mt-1">
                      Participants pay to join, and get their money back if they complete the challenge
                    </p>
                  </div>
                </div>

                {hasSubscription && (
                  <div className="ml-6 space-y-2">
                    <label className="text-sm font-medium">Entry Fee ($)</label>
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
                      This amount will be charged upfront. Participants redeem it upon challenge completion.
                    </p>
                  </div>
                )}
              </div>

              {/* Summary */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4 space-y-2">
                  <p className="font-medium text-sm">Monetization Summary:</p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>
                      • Reward: {isMonetary ? `$${monetaryAmount || '0'}` : 'Badge/Recognition only'}
                    </li>
                    <li>
                      • Entry Fee: {hasSubscription ? `$${subscriptionCost || '0'}` : 'None'}
                    </li>
                    <li>
                      • Approval: {needsApproval ? 'Required' : 'Automatic'}
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end">
        <Button variant="outline" onClick={onCancel} data-testid="button-cancel-create">
          Cancel
        </Button>
        <Button onClick={handleSubmit} size="lg" data-testid="button-create-challenge">
          <Save className="w-4 h-4 mr-2" />
          Create Challenge
        </Button>
      </div>
    </div>
  );
}
