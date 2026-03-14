'use client';

import { useRouter } from 'next/navigation';
import { signOut } from '@/services/supabase';
import { User, Moon, Bell, Calendar, HelpCircle, Info, LogOut } from 'lucide-react';

export default function Settings() {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
    } catch (error) {
      alert('Failed to sign out');
    }
  };

  const SettingItem = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    onClick,
    right 
  }: { 
    icon: any; 
    title: string; 
    subtitle?: string; 
    onClick?: () => void;
    right?: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      className="w-full bg-[#2a2a4e] rounded-xl p-4 flex items-center gap-3 hover:bg-[#3a3a5e] transition"
    >
      <div className="w-10 h-10 rounded-lg bg-[#3a3a5e] flex items-center justify-center">
        <Icon size={20} className="text-[#6366f1]" />
      </div>
      <div className="flex-1 text-left">
        <div className="text-white font-medium">{title}</div>
        {subtitle && <div className="text-gray-500 text-sm">{subtitle}</div>}
      </div>
      {right || (onClick && <ChevronRight size={20} className="text-gray-500" />)}
    </button>
  );

  const ChevronRight = ({ size, className }: { size: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-3">Account</h3>
          <div className="space-y-2">
            <SettingItem 
              icon={User}
              title="Profile"
              subtitle="Manage your account"
            />
            <SettingItem 
              icon={Calendar}
              title="Calendar"
              subtitle="Connect Google Calendar"
              onClick={() => alert('Coming in V2!')}
            />
          </div>
        </div>

        <div>
          <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-3">Preferences</h3>
          <div className="space-y-2">
            <SettingItem 
              icon={Moon}
              title="Dark Mode"
              subtitle="Always on"
            />
            <SettingItem 
              icon={Bell}
              title="Notifications"
              subtitle="Enabled"
            />
          </div>
        </div>

        <div>
          <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-3">About</h3>
          <div className="space-y-2">
            <SettingItem 
              icon={Info}
              title="Version"
              subtitle="1.0.0"
            />
            <SettingItem 
              icon={HelpCircle}
              title="Help & Support"
              onClick={() => alert('Email: support@aitaskapp.com')}
            />
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="w-full bg-[#2a2a4e] rounded-xl p-4 flex items-center gap-3 hover:bg-red-900/30 transition mt-8"
        >
          <LogOut size={20} className="text-red-500" />
          <span className="text-red-500 font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
