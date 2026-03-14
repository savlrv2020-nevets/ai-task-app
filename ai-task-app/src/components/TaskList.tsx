'use client';

import { useState, useEffect } from 'react';
import { getTasks, deleteTask, updateTask } from '@/services/supabase';
import { Task } from '@/types';
import { Trash2, Clock, Check, Circle } from 'lucide-react';

const sampleTasks: Task[] = [
  {
    id: '1',
    userId: '1',
    title: 'Review project proposal',
    description: 'Check the Q2 marketing plan',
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
    title: 'Complete onboarding docs',
    duration: 45,
    priority: 'low',
    status: 'completed',
    completedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

type Filter = 'all' | 'pending' | 'completed';

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return task.status === 'pending';
    if (filter === 'completed') return task.status === 'completed';
    return true;
  });

  const handleToggleComplete = (task: Task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    setTasks(prev => prev.map(t => 
      t.id === task.id ? { ...t, status: newStatus } : t
    ));
  };

  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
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
      <h2 className="text-2xl font-bold text-white mb-4">All Tasks</h2>
      
      {/* Filter buttons */}
      <div className="flex gap-2 mb-6">
        {(['all', 'pending', 'completed'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filter === f 
                ? 'bg-[#6366f1] text-white' 
                : 'bg-[#2a2a4e] text-gray-400 hover:text-white'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-10 text-gray-400">No tasks yet</div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-[#2a2a4e] rounded-xl p-4 flex items-center gap-3 ${
                task.status === 'completed' ? 'opacity-60' : ''
              }`}
            >
              <button
                onClick={() => handleToggleComplete(task)}
                className="text-gray-500 hover:text-green-500 transition"
              >
                {task.status === 'completed' ? (
                  <Check size={20} className="text-green-500" />
                ) : (
                  <Circle size={20} />
                )}
              </button>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(task.priority)}`} />
                  <span className={`text-white font-medium ${
                    task.status === 'completed' ? 'line-through text-gray-500' : ''
                  }`}>
                    {task.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1 text-gray-500 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{task.duration} min</span>
                  </div>
                  {task.description && (
                    <span className="truncate">{task.description}</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleDelete(task.id)}
                className="text-gray-500 hover:text-red-500 transition p-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
