import AccountPage from '../AccountPage';

export default function AccountPageExample() {
  return (
    <AccountPage 
      onEditProfile={() => console.log('Edit profile clicked')}
      onCreateContent={() => console.log('Create content clicked')}
    />
  );
}