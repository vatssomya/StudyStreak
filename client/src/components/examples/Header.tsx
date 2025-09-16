import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header 
      currentStreak={12}
      userName="Alex Student"
      notifications={3}
      onProfileClick={() => console.log('Profile clicked')}
      onNotificationsClick={() => console.log('Notifications clicked')}
      onSettingsClick={() => console.log('Settings clicked')}
    />
  );
}