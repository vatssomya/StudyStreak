import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { 
  Bell, 
  Settings, 
  User,
  Flame,
  Search
} from "lucide-react";

interface HeaderProps {
  currentStreak?: number;
  userName?: string;
  notifications?: number;
  onProfileClick?: () => void;
  onNotificationsClick?: () => void;
  onSettingsClick?: () => void;
}

export default function Header({ 
  currentStreak = 0, 
  userName = "Student",
  notifications = 3,
  onProfileClick,
  onNotificationsClick,
  onSettingsClick
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and brand */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Flame className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold" data-testid="text-brand-name">
                StudyStreak
              </h1>
            </div>
            
            {/* Current streak display */}
            <div className="hidden md:flex items-center gap-2">
              <Flame className="w-4 h-4 text-chart-2" />
              <span className="text-sm font-medium" data-testid="text-header-streak">
                {currentStreak} day streak
              </span>
            </div>
          </div>

          {/* Search bar - hidden on mobile */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search goals, challenges, friends..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => {
                onNotificationsClick?.();
                console.log('Notifications clicked');
              }}
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-notification-count"
                >
                  {notifications}
                </Badge>
              )}
            </Button>

            {/* Settings */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                onSettingsClick?.();
                console.log('Settings clicked');
              }}
              data-testid="button-settings"
            >
              <Settings className="w-5 h-5" />
            </Button>

            {/* Theme toggle */}
            <ThemeToggle />

            {/* Profile */}
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-2"
              onClick={() => {
                onProfileClick?.();
                console.log('Profile clicked');
              }}
              data-testid="button-profile"
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback data-testid="avatar-fallback">
                  {userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="hidden md:block text-sm font-medium" data-testid="text-user-name">
                {userName}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}