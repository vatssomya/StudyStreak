import StudyGoals from '../StudyGoals';

// todo: remove mock functionality
const mockGoals = [
  {
    id: '1',
    title: 'Complete Data Structures Course',
    category: 'dsa' as const,
    progress: 12,
    target: 20,
    unit: 'chapters',
    deadline: 'Dec 15, 2024',
    description: 'Master fundamental data structures and algorithms'
  },
  {
    id: '2',
    title: 'Semester Calculus',
    category: 'semester' as const,
    progress: 8,
    target: 15,
    unit: 'topics',
    deadline: 'Nov 30, 2024',
    description: 'Complete all calculus modules for semester exam'
  },
  {
    id: '3',
    title: 'Machine Learning Fundamentals',
    category: 'ml' as const,
    progress: 5,
    target: 12,
    unit: 'projects',
    deadline: 'Jan 20, 2025',
    description: 'Build practical ML projects and understand core concepts'
  }
];

export default function StudyGoalsExample() {
  return (
    <StudyGoals 
      goals={mockGoals}
      onAddGoal={() => console.log('Add goal triggered')}
      onUpdateGoal={(id, progress) => console.log(`Update goal ${id} to ${progress}`)}
    />
  );
}