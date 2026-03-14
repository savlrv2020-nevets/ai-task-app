import { Task, CalendarEvent, FocusTask, ScheduleSuggestion } from '../types';
import { addMinutes, isWithinInterval, parseISO } from 'date-fns';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export const scheduleTasks = async (
  tasks: Task[],
  calendarEvents: CalendarEvent[],
  availableHours: { start: number; end: number } = { start: 9, end: 17 }
): Promise<ScheduleSuggestion[]> => {
  const today = new Date();
  today.setHours(availableHours.start, 0, 0, 0);
  
  const endOfDay = new Date(today);
  endOfDay.setHours(availableHours.end, 0, 0, 0);

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  pendingTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  const suggestions: ScheduleSuggestion[] = [];
  let currentTime = today;

  for (const task of pendingTasks) {
    if (task.dueDate && new Date(task.dueDate) < new Date()) {
      continue;
    }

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
        suggestedTime: scheduledTime.toISOString(),
        confidence: 0.8,
        reasoning: `Scheduled based on priority: ${task.priority}`,
      });
      
      currentTime = addMinutes(scheduledTime, taskDuration + 5);
    }
  }

  return suggestions;
};

const findNextAvailableSlot = (
  start: Date,
  end: Date,
  busyTimes: CalendarEvent[],
  endOfDay: Date
): Date | null => {
  for (const event of busyTimes) {
    const eventStart = new Date(event.startTime);
    const eventEnd = new Date(event.endTime);
    
    if (
      (start >= eventStart && start < eventEnd) ||
      (end > eventStart && end <= eventEnd) ||
      (start <= eventStart && end >= eventEnd)
    ) {
      return addMinutes(eventEnd, 5);
    }
  }
  
  return start < endOfDay ? start : null;
};

export const generateFocusQueue = async (
  tasks: Task[],
  calendarEvents: CalendarEvent[]
): Promise<FocusTask[]> => {
  const suggestions = await scheduleTasks(tasks, calendarEvents);
  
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

export const parseTaskInput = async (input: string): Promise<Partial<Task>> => {
  if (!OPENAI_API_KEY) {
    return {
      title: input,
      duration: 30,
      priority: 'medium',
    };
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{
          role: 'user',
          content: `Parse this task and extract: title, duration (minutes), priority (low/medium/high), dueDate (YYYY-MM-DD or null). 
Input: "${input}"
Respond with JSON only: { title, duration, priority, dueDate }`
        }],
        response_format: { type: 'json_object' },
      }),
    });

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    
    return {
      title: result.title,
      duration: result.duration || 30,
      priority: result.priority || 'medium',
      dueDate: result.dueDate || null,
    };
  } catch (error) {
    console.error('AI parse error:', error);
    return {
      title: input,
      duration: 30,
      priority: 'medium',
    };
  }
};
