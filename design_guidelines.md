# StudyStreak Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by productivity apps like Notion and Linear, with gamification elements from fitness tracking apps. The design emphasizes motivation, progress visualization, and clean data presentation.

## Core Design Principles
- **Progress-Driven**: Visual emphasis on streaks, achievements, and growth
- **Motivational**: Energizing colors and celebratory micro-interactions
- **Clean Data Display**: Clear hierarchy for study statistics and calendar views
- **Mobile-First**: Optimized for daily mobile video logging

## Color Palette

### Light Mode
- **Primary**: 258 89% 66% (vibrant purple for motivation)
- **Secondary**: 258 25% 25% (dark purple-gray for text)
- **Success/Streak**: 142 71% 45% (encouraging green)
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white cards)

### Dark Mode
- **Primary**: 258 89% 70% (lighter purple for contrast)
- **Secondary**: 258 15% 85% (light purple-gray text)
- **Success/Streak**: 142 65% 55% (brighter green)
- **Background**: 258 25% 8% (deep purple-black)
- **Surface**: 258 20% 12% (elevated dark cards)

### Gradients
- **Hero Background**: Subtle gradient from primary to deeper purple
- **Streak Counter**: Success green to lighter green radial gradient
- **Achievement Cards**: Gentle primary color gradient on hover

## Typography
- **Primary**: Inter (Google Fonts) - clean, modern readability
- **Display**: Inter Bold for streak counters and key metrics
- **Body**: Inter Regular for general content
- **Sizes**: 48px (streak counter), 24px (headings), 16px (body), 14px (captions)

## Layout System
**Tailwind Spacing**: 2, 4, 6, 8, 12, 16 units
- **Card Padding**: p-6 (24px) for comfortable content spacing
- **Section Gaps**: gap-8 (32px) between major components
- **Element Spacing**: gap-4 (16px) for related elements
- **Container Max Width**: max-w-6xl for optimal reading

## Component Library

### Navigation
- **Top Navigation**: Clean horizontal bar with profile avatar, notifications
- **Mobile**: Bottom tab bar with Home, Calendar, Challenges, Profile icons

### Data Visualization
- **Streak Counter**: Large circular progress indicator with gradient fill
- **Calendar Heatmap**: GitHub-style contribution grid with streak colors
- **Progress Bars**: Rounded bars with smooth animations for goals
- **Statistics Cards**: Elevated cards with large numbers and trend indicators

### Content Cards
- **Video Log Cards**: Thumbnail with play overlay, date, and streak indicator
- **Challenge Cards**: Title, participant count, and join button
- **Friend Activity**: Avatar, name, and recent achievement in compact layout

### Forms & Interactions
- **Upload Button**: Prominent circular FAB for daily video logging
- **Goal Input**: Clean form fields with progress validation
- **Friend Invites**: Share modal with link copying functionality

### Overlays
- **Video Player**: Full-screen overlay with minimal controls
- **Achievement Modals**: Celebratory popup with confetti animation
- **Settings**: Side drawer for profile and preferences

## Animations
**Minimal and Purposeful**:
- **Streak Counter**: Gentle bounce when updated
- **Achievement Unlock**: Single confetti burst
- **Card Hover**: Subtle lift with shadow increase
- **Page Transitions**: Smooth slide animations

## Images
### Required Images
- **Hero Background**: Abstract geometric pattern in brand colors for landing page
- **Achievement Icons**: Simple line icons for different milestone types (7-day, 30-day, etc.)
- **Empty States**: Friendly illustrations for no data scenarios
- **Profile Placeholders**: Geometric avatar patterns when no profile image

### Video Content
- **Thumbnail Overlays**: Play button icon with subtle drop shadow
- **Loading States**: Skeleton loaders for video processing
- **Upload Preview**: Camera icon with dashed border for drag-and-drop area

This design creates a motivational, progress-focused experience that encourages daily study habits while maintaining the clean, professional aesthetic expected in productivity applications.