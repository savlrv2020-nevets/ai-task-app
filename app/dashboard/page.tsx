'use client';

import { useState } from 'react';
import FocusQueue from '@/components/FocusQueue';
import TaskList from '@/components/TaskList';
import AddTask from '@/components/AddTask';
import Settings from '@/components/Settings';
import { Zap, List, Settings as SettingsIcon, Plus, X } from 'lucide-react';

type Tab = 'focus' | 'tasks' | 'settings';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('focus');
  const [showAddModal, setShowAddModal] = useState(false);

  const tabs = [
    { id: 'focus' as Tab, label: 'Focus', icon: Zap },
    { id: 'tasks' as Tab, label: 'Tasks', icon: List },
    { id: 'settings' as Tab, label: 'Settings', icon: SettingsIcon },
  ];

  const handleAddComplete = () => {
    setShowAddModal(false);
    setActiveTab('focus');
  };

  return (
    <div className="h-screen bg-[#0d0d12] flex flex-col overflow-hidden">
      {/* Header - minimal & clean */}
      <header 
        className="flex-shrink-0 px-5 pt-safe pb-3 border-b border-white/5"
        style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top))' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Today</h1>
            <p className="text-sm text-zinc-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="text-3xl">🦀</div>
        </div>
      </header>

      {/* Content area - scrollable */}
      <main className="flex-1 overflow-y-auto px-5 pb-28 pt-4">
        <div className="animate-fade-in">
          {activeTab === 'focus' && <FocusQueue />}
          {activeTab === 'tasks' && <TaskList />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>

      {/* FAB - Floating Action Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 z-40"
        style={{ 
          boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      {/* Bottom Navigation */}
      <nav 
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/5"
        style={{ 
          paddingBottom: 'env(safe-area-inset-bottom)',
          background: 'rgba(13, 13, 18, 0.9)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
      >
        <div className="flex justify-around items-end h-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
                activeTab === tab.id ? 'text-white' : 'text-zinc-500'
              }`}
            >
              <div className={`transition-transform duration-200 ${activeTab === tab.id ? 'scale-110' : ''}`}>
                <tab.icon 
                  size={24} 
                  strokeWidth={activeTab === tab.id ? 2.5 : 2}
                  className={activeTab === tab.id ? 'text-[#6366f1]' : ''}
                />
              </div>
              <span className={`text-[10px] font-medium mt-1 ${activeTab === tab.id ? 'text-white' : 'text-zinc-500'}`}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] animate-scale-in">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />
          
          {/* Modal Content */}
          <div 
            className="absolute bottom-0 left-0 right-0 bg-[#18181f] rounded-t-3xl max-h-[90vh] overflow-y-auto"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-zinc-700 rounded-full" />
            </div>
            
            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-4 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">New Task</h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition"
              >
                <X size={18} />
              </button>
            </div>
            
            {/* Add Task Form */}
            <div className="p-5">
              <AddTask onComplete={handleAddComplete} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
