'use client';

import { useState } from 'react';
import FocusQueue from '@/components/FocusQueue';
import TaskList from '@/components/TaskList';
import AddTask from '@/components/AddTask';
import Settings from '@/components/Settings';
import { Zap, List, Plus, Settings as SettingsIcon } from 'lucide-react';

type Tab = 'focus' | 'tasks' | 'add' | 'settings';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('focus');

  const tabs = [
    { id: 'focus' as Tab, label: 'Focus', icon: Zap },
    { id: 'tasks' as Tab, label: 'Tasks', icon: List },
    { id: 'add' as Tab, label: 'Add', icon: Plus },
    { id: 'settings' as Tab, label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      {/* Header */}
      <header className="p-4 border-b border-[#2a2a4e]">
        <h1 className="text-xl font-bold text-white">AI Task App</h1>
      </header>

      {/* Content */}
      <main className="p-4 pb-24">
        {activeTab === 'focus' && <FocusQueue />}
        {activeTab === 'tasks' && <TaskList />}
        {activeTab === 'add' && <AddTask onComplete={() => setActiveTab('focus')} />}
        {activeTab === 'settings' && <Settings />}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#1a1a2e] border-t border-[#2a2a4e] p-2">
        <div className="flex justify-around">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center p-2 rounded-lg transition ${
                activeTab === tab.id ? 'text-[#6366f1]' : 'text-gray-500'
              }`}
            >
              <tab.icon size={24} />
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
