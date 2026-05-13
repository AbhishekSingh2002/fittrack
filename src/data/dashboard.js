export const dashboardStats = [
  { id: 1, label: 'Calories Burned', value: '2,847', unit: 'kcal', icon: 'Flame', change: '+12%', trend: 'up', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950' },
  { id: 2, label: 'Workouts This Week', value: '5', unit: 'sessions', icon: 'Dumbbell', change: '+2', trend: 'up', color: 'text-primary-500', bg: 'bg-primary-50 dark:bg-primary-950' },
  { id: 3, label: 'Active Streak', value: '14', unit: 'days', icon: 'Zap', change: 'Personal best!', trend: 'up', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-950' },
  { id: 4, label: 'Goal Progress', value: '73', unit: '%', icon: 'Target', change: '+8% this week', trend: 'up', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950' },
]

export const weeklyActivity = [
  { day: 'Mon', calories: 420, duration: 45, type: 'Strength' },
  { day: 'Tue', calories: 310, duration: 35, type: 'Cardio' },
  { day: 'Wed', calories: 0, duration: 0, type: 'Rest' },
  { day: 'Thu', calories: 580, duration: 60, type: 'HIIT' },
  { day: 'Fri', calories: 395, duration: 50, type: 'Strength' },
  { day: 'Sat', calories: 720, duration: 80, type: 'Run' },
  { day: 'Sun', calories: 220, duration: 30, type: 'Yoga' },
]

export const todaysWorkout = [
  { id: 1, name: 'Barbell Squat', sets: '4 × 8', weight: '80kg', done: true },
  { id: 2, name: 'Romanian Deadlift', sets: '3 × 10', weight: '60kg', done: true },
  { id: 3, name: 'Leg Press', sets: '3 × 12', weight: '120kg', done: false },
  { id: 4, name: 'Walking Lunges', sets: '3 × 16', weight: 'Bodyweight', done: false },
  { id: 5, name: 'Calf Raises', sets: '4 × 15', weight: '60kg', done: false },
  { id: 6, name: 'Plank', sets: '3 × 60s', weight: '—', done: false },
]

export const recentMeals = [
  { id: 1, name: 'Overnight Oats', calories: 380, time: '7:30 AM', type: 'Breakfast' },
  { id: 2, name: 'Grilled Chicken Salad', calories: 520, time: '12:15 PM', type: 'Lunch' },
  { id: 3, name: 'Protein Shake', calories: 180, time: '3:45 PM', type: 'Snack' },
]

export const navItems = [
  { icon: 'LayoutDashboard', label: 'Dashboard', path: '/dashboard' },
  { icon: 'Dumbbell', label: 'Workouts', path: '/dashboard/workouts' },
  { icon: 'Apple', label: 'Nutrition', path: '/dashboard/nutrition' },
  { icon: 'BarChart3', label: 'Progress', path: '/dashboard/progress' },
  { icon: 'Users', label: 'Community', path: '/dashboard/community' },
  { icon: 'Settings', label: 'Settings', path: '/dashboard/settings' },
]
