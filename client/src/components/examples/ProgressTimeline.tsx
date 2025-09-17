import ProgressTimeline from '../ProgressTimeline';

export default function ProgressTimelineExample() {
  return (
    <ProgressTimeline 
      showCompleted={true}
      onItemClick={(item) => console.log('Timeline item clicked:', item.title)}
      onMarkComplete={(itemId) => console.log('Mark complete:', itemId)}
    />
  );
}