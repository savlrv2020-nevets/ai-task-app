'use client';

import { useState, useEffect } from 'react';
import { generateFocusQueue } from '@/services/aiScheduler';
import { completeTask } from '@/services/supabase';
import { Task, FocusTask, CalendarEvent } from '@/types';
import { Check, Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const sampleTasks: Task[] = [
  {
    id: '1',
    userId: '1',
    title: 'Review project proposal',
    duration: 30,
    priority: 'high',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: '1',
    title: 'Write follow-up emails',
    duration: 20,
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    userId: '1',
    title: 'Plan next sprint',
    duration: 45,
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    userId: '1',
    title: 'Update documentation',
    duration: 30,
    priority: 'low',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function FocusQueue() {
  const [focusTasks, setFocusTasks] = useState<FocusTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQueue();
  }, []);

  const loadQueue = async () => {
    try {
      const mockCalendar: CalendarEvent[] = [
        {
          id: '1',
          title: 'Team Meeting',
          startTime: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
          endTime: new Date(new Date().setHours(11, 0, 0, 0)).toISOString(),
          isBusy: true,
        },
      ];

      const queue = await generateFocusQueue(sampleTasks, mockCalendar);
      setFocusTasks(queue);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (taskId: string) => {
    setFocusTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-[#6366f1]';
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Today's Focus</h2>
        <p className="text-gray-400">{format(new Date(), 'EEEE, MMMM d')}</p>
      </div>

      {loading ? (
        <div className="text-gray-400 text-center py-10">Generating your focus queue...</div>
      ) : focusTasks.length === 0 ? (
        <div className="text-center py-10">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-bold text-white">All clear!</h3>
          <p className="text-gray-400">Add some tasks to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {focusTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-[#2a2a4e] rounded-2xl p-4 ${task.startNow ? 'border-2 border-[#6366f1]' : ''}`}
            >
              {task.startNow && (
                <div className="bg-[#6366f1] text-white text-xs font-bold px-2 py-1 rounded inline-block mb-2">
                  START NOW
                </div>
              )}
              
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                <h3 className="text-lg font-semibold text-white flex-1">{task.title}</h3>
              </div>
              
              <div className="flex gap-4 text-gray-400 text-sm mb-2">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{task.duration} min</span>
                </div>
                {task.scheduledTime && (
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{format(new Date(task.scheduledTime), 'h:mm a')}</span>
                  </div>
                )}
              </div>
              
              {task.reason && (
                <p className="text-gray-500 text-sm italic mb-3">{task.reason}</p>
              )}
              
              <button
                onClick={() => handleComplete(task.id)}
                className="flex items-center gap-2 text-green-500 hover:text-green-400 transition"
              >
                <Check size={18} />
                <span className="text-sm font-medium">Mark Done</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
