import { createClient } from '@supabase/supabase-js';
import { Task, User, UserSettings } from '../types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth functions
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async (): Promise<User | null> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  
  return {
    id: user.id,
    email: user.email || '',
    name: user.user_metadata?.name,
    avatarUrl: user.user_metadata?.avatar_url,
    createdAt: new Date(user.created_at),
  };
};

// Task CRUD operations
export const createTask = async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> => {
  const { data, error } = await supabase
    .from('tasks')
    .insert(task)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getTasks = async (userId: string): Promise<Task[]> => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('userId', userId)
    .order('createdAt', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const getTodaysTasks = async (userId: string): Promise<Task[]> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('userId', userId)
    .or('scheduledTime.gte.' + today.toISOString() + ',scheduledTime.is.null')
    .order('scheduledTime', { ascending: true });
  
  if (error) throw error;
  return data || [];
};

export const updateTask = async (id: string, updates: Partial<Task>): Promise<Task> => {
  const { data, error } = await supabase
    .from('tasks')
    .update({ ...updates, updatedAt: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const deleteTask = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

export const completeTask = async (id: string, actualDuration?: number): Promise<Task> => {
  return updateTask(id, {
    status: 'completed',
    completedAt: new Date(),
    actualDuration,
  });
};

// Settings
export const getSettings = async (userId: string): Promise<UserSettings | null> => {
  const { data, error } = await supabase
    .from('settings')
    .select('*')
    .eq('userId', userId)
    .single();
  
  if (error) return null;
  return data;
};

export const updateSettings = async (userId: string, settings: Partial<UserSettings>): Promise<UserSettings> => {
  const { data, error } = await supabase
    .from('settings')
    .upsert({ userId, ...settings })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};
