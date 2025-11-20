import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

interface CalendarDay {
  date: string;
  hasLog: boolean;
  streakDay: number | null;
  isToday: boolean;
}

interface StreakCalendarProps {
  currentMonth?: Date;
  studyLogs?: CalendarDay[];
  onDayClick?: (date: string) => void;
}

export default function StreakCalendar({ 
  currentMonth = new Date(), 
  studyLogs = [],
  onDayClick 
}: StreakCalendarProps) {
  const [viewMonth, setViewMonth] = useState(currentMonth);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (CalendarDay | null)[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const logData = studyLogs.find(log => log.date === dateStr);
      const today = new Date();
      const isToday = 
        year === today.getFullYear() && 
        month === today.getMonth() && 
        day === today.getDate();

      days.push({
        date: dateStr,
        hasLog: logData?.hasLog || false,
        streakDay: logData?.streakDay || null,
        isToday
      });
    }

    return days;
  };

  const days = getDaysInMonth(viewMonth);
  const totalLogsThisMonth = days.filter(day => day?.hasLog).length;
  const currentStreak = Math.max(...studyLogs.map(log => log.streakDay || 0), 0);

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(viewMonth);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setViewMonth(newDate);
    console.log(`Navigate to ${monthNames[newDate.getMonth()]} ${newDate.getFullYear()}`);
  };

  const getDayIntensity = (day: CalendarDay | null) => {
    if (!day?.hasLog) return '';
    if (!day.streakDay) return 'bg-chart-2/20';
    if (day.streakDay <= 3) return 'bg-chart-2/40';
    if (day.streakDay <= 7) return 'bg-chart-2/60';
    if (day.streakDay <= 14) return 'bg-chart-2/80';
    return 'bg-chart-2';
  };

  return (
    <Card className="w-full" data-testid="card-streak-calendar">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2" data-testid="text-calendar-title">
            <Calendar className="w-5 h-5" />
            Study Calendar
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" data-testid="badge-monthly-logs">
              {totalLogsThisMonth} days this month
            </Badge>
            <Badge variant="outline" data-testid="badge-current-streak">
              {currentStreak} day streak
            </Badge>
          </div>
        </div>
        
        {/* Month navigation */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateMonth('prev')}
            data-testid="button-prev-month"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <h3 className="text-lg font-semibold" data-testid="text-month-year">
            {monthNames[viewMonth.getMonth()]} {viewMonth.getFullYear()}
          </h3>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateMonth('next')}
            data-testid="button-next-month"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Weekday headers */}
          {weekdays.map((day) => (
            <div 
              key={day} 
              className="p-2 text-center text-sm font-medium text-muted-foreground"
              data-testid={`header-${day.toLowerCase()}`}
            >
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {days.map((day, index) => (
            <div key={index} className="aspect-square p-1">
              {day ? (
                <div
                  className={`
                    w-full h-full rounded-lg flex items-center justify-center text-sm cursor-pointer
                    transition-colors hover-elevate
                    ${getDayIntensity(day)}
                    ${day.isToday ? 'ring-2 ring-primary ring-offset-1' : ''}
                    ${day.hasLog ? 'text-white font-medium' : 'text-foreground'}
                  `}
                  onClick={() => {
                    onDayClick?.(day.date);
                    console.log(`Clicked day: ${day.date}`);
                  }}
                  data-testid={`day-${day.date}`}
                >
                  {new Date(day.date).getDate()}
                  {day.hasLog && day.streakDay && (
                    <div className="absolute mt-6 text-xs">
                      {day.streakDay}
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-full" />
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-sm bg-muted" />
            <div className="w-3 h-3 rounded-sm bg-chart-2/20" />
            <div className="w-3 h-3 rounded-sm bg-chart-2/40" />
            <div className="w-3 h-3 rounded-sm bg-chart-2/60" />
            <div className="w-3 h-3 rounded-sm bg-chart-2/80" />
            <div className="w-3 h-3 rounded-sm bg-chart-2" />
          </div>
          <span>More</span>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-2">
          Each square represents a day. Darker colors indicate longer streaks.
        </p>
      </CardContent>
    </Card>
  );
}