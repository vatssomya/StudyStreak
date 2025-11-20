# Challenge Admin Features - Quick Guide

## Components Created

### 1. **ChallengeSettings** (`client/src/components/features/ChallengeSettings.tsx`)
Admin panel for managing challenge rules, rewards, and monetization.

**Features:**
- **Rules Tab**: Add, edit, and remove challenge rules
- **Rewards Tab**: Configure monetary rewards and entry fees/subscriptions
- **Approval Tab**: Toggle admin approval requirement for rewards

**How to use:**
```tsx
<ChallengeSettings
  challengeId={challenge.id}
  currentRules={challenge.rules}
  monetaryReward={challenge.monetaryReward || 0}
  subscriptionPrice={challenge.subscriptionPrice || 0}
  subscriptionRequired={challenge.subscriptionRequired || false}
  approvalRequired={challenge.approvalRequired || false}
  onSaveRules={(rules) => console.log('Rules saved:', rules)}
  onSaveRewards={(config) => console.log('Rewards saved:', config)}
  onClose={() => setShowSettings(false)}
/>
```

---

### 2. **RewardApproval** (`client/src/components/features/RewardApproval.tsx`)
Admin panel to review and approve/reject participant rewards and badges.

**Features:**
- List all pending reward/badge approvals
- Show participant info, completion date, and reward details
- Approve with one click
- Reject with explanation (optional)
- Shows monetary amounts for rewards

**How to use:**
```tsx
<RewardApproval
  challengeId={challenge.id}
  pendingRewards={[
    {
      id: 'reward-1',
      userId: 'user-1',
      userName: 'John Doe',
      type: 'badge' | 'monetary',
      title: 'Python Master',
      description: 'Completed 30-day DSA challenge',
      amount: 100, // optional, for monetary rewards
      completedOn: '2025-11-12',
      requestedAt: '2025-11-12'
    }
  ]}
  onApproveReward={(rewardId) => console.log('Approved:', rewardId)}
  onRejectReward={(rewardId) => console.log('Rejected:', rewardId)}
/>
```

---

### 3. **ConfirmDialog** (`client/src/components/ui/confirm-dialog.tsx`)
Reusable confirmation modal (uses React portal to avoid z-index issues).

**Features:**
- Modal overlay with customizable title/description
- Approve/Cancel buttons with async handling
- Shows loading state during async operations

**How to use:**
```tsx
<ConfirmDialog
  open={isOpen}
  title="Confirm Action"
  description="Are you sure?"
  confirmText="Yes"
  cancelText="No"
  isLoading={false}
  onCancel={() => setOpen(false)}
  onConfirm={() => handleAction()}
/>
```

---

## Where to Access These Features

### In `ChallengeDetail.tsx`

1. **Settings Button** (for admins only)
   - Shows a ⚙️ settings icon in the header (next to Join/Leave buttons)
   - Only visible if `challenge.isAdmin === true`
   - Clicking opens the settings modal

2. **Settings Modal**
   - Contains two tabs:
     - **Settings**: Rules, Rewards, and Approval configuration
     - **Approvals**: Pending reward/badge approvals (only shows if there are pending items)

3. **Challenge Info Cards**
   - Shows participant count (top-left card)
   - Shows reward info (bottom-right card)

---

## Data Structure (Challenge Interface)

```tsx
interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'streak' | 'goal' | 'competition';
  participants: number;              // Number of people joined
  maxParticipants: number;           // Max capacity
  duration: string;                  // e.g., "30 days"
  reward: string;                    // Main reward description
  isPublic: boolean;
  isJoined: boolean;
  creator: string;                   // Challenge creator name
  creatorId?: string;               // Creator user ID
  endDate: string;
  startDate: string;
  rules: string[];                  // Array of rules
  isAdmin?: boolean;                // Is current user the admin?
  monetaryReward?: number;          // $ amount of reward
  subscriptionPrice?: number;       // Entry fee in $
  subscriptionRequired?: boolean;   // Does it require payment?
  approvalRequired?: boolean;       // Needs admin approval?
  userProgress: {
    currentStreak: number;
    longestStreak: number;
    totalDays: number;
    completionRate: number;
    rank: number;
  };
}
```

---

## How to See Participants in Your Challenge

### Option 1: View Participants Card (Already exists)
- In `ChallengeDetail`, the **top-left info card** shows:
  - Total participants joined
  - Max participants capacity
  - Visual progress bar showing spots filled

### Option 2: Add Participants Tab (To be built)
To add a dedicated participants list tab, update `ChallengeDetail` to include:
```tsx
<TabsTrigger value="participants">Participants ({challenge.participants})</TabsTrigger>

<TabsContent value="participants">
  {/* List all participants with their stats */}
  {participants.map(p => (
    <div key={p.id}>
      <Avatar src={p.avatar} />
      <span>{p.name}</span>
      <span>{p.completionRate}% complete</span>
    </div>
  ))}
</TabsContent>
```

---

## Step-by-Step: Set Up Admin for Your Challenge

1. When creating a challenge, set:
   ```tsx
   challenge.isAdmin = true  // if user is creator
   challenge.monetaryReward = 100  // (optional) monetary reward
   challenge.subscriptionPrice = 9.99  // (optional) entry fee
   challenge.subscriptionRequired = false  // require payment?
   challenge.approvalRequired = true  // require admin approval?
   ```

2. Go to your challenge detail page
3. You'll see a **⚙️ Settings button** in the top-right
4. Click it to open the admin panel
5. Configure:
   - **Rules**: Add/remove challenge rules
   - **Rewards**: Toggle monetary rewards and entry fees
   - **Approval**: Toggle whether you need to manually approve participant rewards
   - **Approvals Tab**: See and approve/reject pending rewards

---

## Next Steps to Implement

1. **Participants List Tab** - Show all participants with their progress
2. **Leaderboard** - Sort participants by rank/completion/streak
3. **Participant Management** - Remove/kick participants (admin only)
4. **Reward Approval Workflow** - Auto-send notifications when participants complete
5. **Monetary Integration** - Connect to payment processor (Stripe, PayPal)
6. **Email Notifications** - Notify admins of approvals needed

---

## File Locations

- `client/src/components/features/ChallengeSettings.tsx` - Admin settings panel
- `client/src/components/features/RewardApproval.tsx` - Reward approval list
- `client/src/components/features/ChallengeDetail.tsx` - Main challenge page (integrates both above)
- `client/src/components/ui/confirm-dialog.tsx` - Reusable confirmation modal
