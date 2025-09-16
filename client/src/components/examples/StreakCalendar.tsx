import StreakCalendar from '../StreakCalendar';

// todo: remove mock functionality
const generateMockStudyLogs = () => {
  const logs = [];
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  // Generate some study logs for the current month
  for (let day = 1; day <= today.getDate(); day++) {
    // Simulate 70% study completion rate
    if (Math.random() > 0.3) {
      const date = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      logs.push({
        date,
        hasLog: true,
        streakDay: Math.floor(Math.random() * 15) + 1, // Random streak day 1-15
        isToday: day === today.getDate()
      });
    }
  }
  
  return logs;
};

export default function StreakCalendarExample() {
  return (
    <StreakCalendar 
      studyLogs={generateMockStudyLogs()}
      onDayClick={(date) => console.log('View day:', date)}
    />
  );
}