// Task types
export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  duration: number; // in minutes
  estimatedDuration?: number;
  actualDuration?: number;
  dueDate?: Date;
  doneBy?: Date;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  scheduledTime?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  createdAt: Date;
}

// Calendar types
export interface CalendarEvent {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  isBusy: boolean;
}

// AI Scheduling types
export interface ScheduleSuggestion {
  taskId: string;
  suggestedTime: Date;
  confidence: number;
  reasoning: string;
}

// Focus Queue types
export interface FocusTask extends Task {
  startNow?: boolean;
  reason: string;
}

// Settings
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  dailyFocusLimit: number; // minutes
  notifications: boolean;
  calendarConnected: boolean;
}
