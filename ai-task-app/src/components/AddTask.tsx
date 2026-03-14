'use client';

import { useState } from 'react';
import { parseTaskInput } from '@/services/aiScheduler';
import { createTask } from '@/services/supabase';
import { Task } from '@/types';
import { Sparkles, Loader2 } from 'lucide-react';

export default function AddTask({ onComplete }: { onComplete: () => void }) {
  const [input, setInput] = useState('');
  const [parsedData, setParsedData] = useState<Partial<Task> | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('30');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleParse = async () => {
    if (!input.trim()) {
      alert('Please enter a task');
      return;
    }

    setLoading(true);
    try {
      const result = await parseTaskInput(input);
      setParsedData(result);
      setTitle(result.title || '');
      setDuration(String(result.duration || 30));
      setPriority(result.priority || 'medium');
      setShowDetails(true);
    } catch (error) {
      setTitle(input);
      setDuration('30');
      setPriority('medium');
      setShowDetails(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    setLoading(true);
    try {
      // Demo: just show success
      alert('Task added to your queue!');
      setInput('');
      setTitle('');
      setDuration('30');
      setPriority('medium');
      setParsedData(null);
      setShowDetails(false);
      onComplete();
    } catch (error: any) {
      alert(error.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2">Add Task</h2>
      <p className="text-gray-400 mb-6">Describe what you need to do — I'll figure out the rest!</p>

      {!showDetails ? (
        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Write quarterly report by Friday"
            className="w-full bg-[#2a2a4e] text-white rounded-xl p-4 h-32 outline-none focus:ring-2 focus:ring-[#6366f1] resize-none"
          />
          
          <button
            onClick={handleParse}
            disabled={loading}
            className="w-full bg-[#6366f1] text-white font-semibold rounded-xl p-4 flex items-center justify-center gap-2 hover:bg-[#5558e3] transition disabled:opacity-50"
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Sparkles size={20} />
            )}
            <span>{loading ? 'Analyzing...' : 'AI Parse'}</span>
          </button>

          <button
            onClick={() => setShowDetails(true)}
            className="w-full text-gray-500 py-2 hover:text-gray-300 transition"
          >
            Or enter manually →
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {parsedData && (
            <div className="bg-[#2a2a4e] p-3 rounded-lg flex items-center gap-2 text-[#6366f1]">
              <Sparkles size={16} />
              <span className="text-sm">AI parsed your task</span>
            </div>
          )}

          <div>
            <label className="text-gray-400 text-sm">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#2a2a4e] text-white rounded-xl p-4 mt-1 outline-none focus:ring-2 focus:ring-[#6366f1]"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm">Duration (minutes)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-[#2a2a4e] text-white rounded-xl p-4 mt-1 outline-none focus:ring-2 focus:ring-[#6366f1]"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm">Priority</label>
            <div className="flex gap-2 mt-2">
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-3 rounded-lg font-medium transition ${
                    priority === p
                      ? p === 'low' ? 'bg-green-600 text-white' 
                        : p === 'medium' ? 'bg-amber-600 text-white'
                        : 'bg-red-600 text-white'
                      : 'bg-[#2a2a4e] text-gray-400 hover:text-white'
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => {
                setShowDetails(false);
                setInput('');
                setParsedData(null);
              }}
              className="flex-1 bg-[#2a2a4e] text-gray-400 py-4 rounded-xl font-medium hover:text-white transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-medium hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Add Task'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
