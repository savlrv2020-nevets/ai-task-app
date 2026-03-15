'use client';

import { useState, useEffect } from 'react';
import { generateFocusQueue } from '@/services/aiScheduler';
import { completeTask } from '@/services/supabase';
import { Task, FocusTask, CalendarEvent } from '@/types';
import { Check, Clock, Zap, Target } from 'lucide-react';

const sampleTasks: Task[] = [
  {
    id: '1',
    userId: '1',
    title: 'Review project proposal',
    duration: 30,
    priority: 'high',
    status: 'pending',
    tags: ['work', 'urgent'],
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
    tags: ['communication'],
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
    tags: ['planning'],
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
    tags: ['docs'],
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
    // Animate out then remove
    setFocusTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, completing: true } : t
    ));
    setTimeout(() => {
      setFocusTasks(prev => prev.filter(t => t.id !== taskId));
    }, 300);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-violet-500/20 text-violet-400 border-violet-500/30';
    }
  };

  const getPriorityDot = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-violet-500';
    }
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/10 border border-white/5 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target size={16} className="text-[#6366f1]" />
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Tasks</span>
          </div>
          <div className="text-2xl font-bold text-white">{focusTasks.length}</div>
          <div className="text-xs text-zinc-500">in queue</div>
        </div>
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-white/5 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-amber-500" />
            <span className="text-xs text-zinc-400 uppercase tracking-wider">Focus</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {focusTasks.reduce((acc, t) => acc + t.duration, 0)}
          </div>
          <div className="text-xs text-zinc-500">minutes</div>
        </div>
      </div>

      {/* Focus Section */}
      <div className="mb-4">
        <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider flex items-center gap-2">
          <Zap size={14} className="text-amber-400" />
          Ready to focus
        </h2>
      </div>

      {loading ? (
        <div className="text-zinc-500 text-center py-12 flex flex-col items-center">
          <div className="w-8 h-8 border-2 border-[#6366f1]/30 border-t-[#6366f1] rounded-full animate-spin mb-3" />
          <span className="text-sm">Optimizing your queue...</span>
        </div>
      ) : focusTasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-lg font-semibold text-white mb-1">All clear!</h3>
          <p className="text-zinc-500 text-sm">Add some tasks to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {focusTasks.map((task, index) => (
            <div
              key={task.id}
              className={`group bg-[#1f1f2a] rounded-2xl p-4 border border-white/5 transition-all duration-300 hover:border-white/10 hover:shadow-lg hover:shadow-black/20 ${
                task.startNow ? 'ring-1 ring-[#6366f1]/50 bg-gradient-to-r from-[#6366f1]/10 to-transparent' : ''
              } ${task.completing ? 'task-complete' : ''}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {task.startNow && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-[#6366f1] text-white flex items-center gap-1">
                    <Zap size={10} fill="currentColor" />
                    START NOW
                  </span>
                  <span className="text-xs text-zinc-500">
                    {task.duration} min recommended
                  </span>
                </div>
              )}
              
              <div className="flex items-start gap-3">
                {/* Priority indicator */}
                <div className={`w-1.5 h-full min-h-[40px] rounded-full ${getPriorityDot(task.priority)} mt-0.5`} />
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate">{task.title}</h3>
                  
                  <div className="flex items-center gap-3 mt-2 text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} />
                      <span className="text-sm">{task.duration} min</span>
                    </div>
                    {task.scheduledTime && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">
                          {new Date(task.scheduledTime).toLocaleTimeString('en-US', { 
                            hour: 'numeric', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {task.reason && (
                    <p className="text-zinc-500 text-sm mt-2 italic line-clamp-2">{task.reason}</p>
                  )}
                  
                  {/* Tags */}
                  {task.tags && task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {task.tags.map((tag, i) => (
                        <span 
                          key={i}
                          className="chip chip-tag"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Complete button */}
                <button
                  onClick={() => handleComplete(task.id)}
                  className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-green-500 hover:bg-green-500/10 transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Check size={20} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
