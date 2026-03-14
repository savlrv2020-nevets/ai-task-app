// Task types
export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  duration: number;
  estimatedDuration?: number;
  actualDuration?: number;
  dueDate?: string;
  doneBy?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  scheduledTime?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  isBusy: boolean;
}

export interface ScheduleSuggestion {
  taskId: string;
  suggestedTime: string;
  confidence: number;
  reasoning: string;
}

export interface FocusTask extends Task {
  startNow?: boolean;
  reason: string;
}
