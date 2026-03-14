import OpenAI from 'openai';
import { Task, CalendarEvent, FocusTask, ScheduleSuggestion } from '../types';
import { format, addMinutes, isWithinInterval, parseISO } from 'date-fns';

// Initialize OpenAI only if API key is available
const openai = process.env.OPENAI_API_KEY || process.env.EXPO_PUBLIC_OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || process.env.EXPO_PUBLIC_OPENAI_API_KEY,
    })
  : null;

// AI Prompt for scheduling
const SCHEDULING_PROMPT = `You are a smart task scheduling assistant. Given a list of tasks and busy calendar times, suggest the best schedule.

Tasks format:
- id: string
- title: string  
- duration: number (minutes)
- priority: 'low' | 'medium' | 'high'
- dueDate: optional ISO date
- doneBy: optional ISO date

Calendar format:
- startTime: ISO date
- endTime: ISO date

Rules:
1. Higher priority tasks first
2. Tasks with due dates must be scheduled before due date
3. Don't schedule during busy calendar times
4. Estimate realistic time needed
5. Consider energy levels (morning = harder tasks)
6. Leave 5-minute gaps between tasks

Respond with JSON array of suggestions:
[{ taskId, suggestedTime (ISO), confidence (0-1), reasoning }]`;

export const scheduleTasks = async (
  tasks: Task[],
  calendarEvents: CalendarEvent[],
  availableHours: { start: number; end: number } = { start: 9, end: 17 }
): Promise<ScheduleSuggestion[]> => {
  const today = new Date();
  today.setHours(availableHours.start, 0, 0, 0);
  
  const endOfDay = new Date(today);
  endOfDay.setHours(availableHours.end, 0, 0, 0);

  // Filter pending tasks
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  
  // Sort by priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  pendingTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  const suggestions: ScheduleSuggestion[] = [];
  let currentTime = today;

  for (const task of pendingTasks) {
    // Skip if task has a due date in the past
    if (task.dueDate && new Date(task.dueDate) < new Date()) {
      continue;
    }

    // Find next available slot
    const taskDuration = task.duration || 30;
    let scheduledTime = findNextAvailableSlot(
      currentTime,
      addMinutes(currentTime, taskDuration),
      calendarEvents,
      endOfDay
    );

    if (scheduledTime && scheduledTime < endOfDay) {
      suggestions.push({
        taskId: task.id,
        suggestedTime: scheduledTime,
        confidence: 0.8,
        reasoning: `Scheduled based on priority: ${task.priority}`,
      });
      
      currentTime = addMinutes(scheduledTime, taskDuration + 5); // 5 min buffer
    }
  }

  return suggestions;
};

// Simple slot finder (fallback if OpenAI is unavailable)
const findNextAvailableSlot = (
  start: Date,
  end: Date,
  busyTimes: CalendarEvent[],
  endOfDay: Date
): Date | null => {
  // Check if this slot conflicts with any calendar event
  for (const event of busyTimes) {
    const eventStart = new Date(event.startTime);
    const eventEnd = new Date(event.endTime);
    
    if (
      (start >= eventStart && start < eventEnd) ||
      (end > eventStart && end <= eventEnd) ||
      (start <= eventStart && end >= eventEnd)
    ) {
      // Conflict found, move to after the event
      return addMinutes(eventEnd, 5);
    }
  }
  
  // No conflict
  return start < endOfDay ? start : null;
};

// Generate Focus Queue (top 3-5 tasks for today)
export const generateFocusQueue = async (
  tasks: Task[],
  calendarEvents: CalendarEvent[]
): Promise<FocusTask[]> => {
  const suggestions = await scheduleTasks(tasks, calendarEvents);
  
  // Get top 5 tasks
  const topTasks = suggestions.slice(0, 5).map(suggestion => {
    const task = tasks.find(t => t.id === suggestion.taskId)!;
    return {
      ...task,
      scheduledTime: suggestion.suggestedTime,
      startNow: suggestion === suggestions[0],
      reason: suggestion.reasoning,
    };
  });

  return topTasks;
};

// Parse natural language input
export const parseTaskInput = async (input: string): Promise<Partial<Task>> => {
  // If OpenAI is not available, use simple parsing
  if (!openai) {
    return {
      title: input,
      duration: 30,
      priority: 'medium',
    };
  }

  const prompt = `Parse this task input and extract structured data:
  
Input: "${input}"

Respond with JSON:
{ 
  title: "task name",
  duration: number (minutes, estimate if not specified),
  priority: "low" | "medium" | "high",
  dueDate: "YYYY-MM-DD" or null,
  doneBy: "YYYY-MM-DD" or null
}

Rules:
- Infer duration from context if not specified (meeting = 30min, write report = 60min)
- Infer priority from urgency words (ASAP, urgent, important = high)
- Extract dates if mentioned`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0].message.content);
    return {
      title: result.title,
      duration: result.duration || 30,
      priority: result.priority || 'medium',
      dueDate: result.dueDate ? new Date(result.dueDate) : undefined,
      doneBy: result.doneBy ? new Date(result.doneBy) : undefined,
    };
  } catch (error) {
    // Fallback to simple parsing
    return {
      title: input,
      duration: 30,
      priority: 'medium',
    };
  }
};

// Learn from user behavior
export const learnUserPatterns = async (
  tasks: Task[]
): Promise<{ avgDuration: number; commonPatterns: string[] }> => {
  const completedTasks = tasks.filter(t => t.status === 'completed' && t.actualDuration);
  
  if (completedTasks.length < 5) {
    return { avgDuration: 30, commonPatterns: [] };
  }

  const totalDuration = completedTasks.reduce((sum, t) => sum + (t.actualDuration || 0), 0);
  const avgDuration = Math.round(totalDuration / completedTasks.length);

  // Simple pattern detection
  const patterns: string[] = [];
  const morningTasks = completedTasks.filter(t => {
    const hour = new Date(t.createdAt).getHours();
    return hour < 12;
  });
  
  if (morningTasks.length > completedTasks.length * 0.6) {
    patterns.push('Morning person - schedule hard tasks early');
  }

  return { avgDuration, commonPatterns: patterns };
};
