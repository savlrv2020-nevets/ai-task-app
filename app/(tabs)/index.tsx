import { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getTodaysTasks, completeTask } from '../../src/services/supabase';
import { generateFocusQueue } from '../../src/services/aiScheduler';
import { Task, FocusTask, CalendarEvent } from '../../types';
import { format } from 'date-fns';

export default function FocusScreen() {
  const [focusTasks, setFocusTasks] = useState<FocusTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFocusQueue = async () => {
    try {
      // For MVP, use mock calendar events
      const mockCalendar: CalendarEvent[] = [
        {
          id: '1',
          title: 'Team Meeting',
          startTime: new Date(new Date().setHours(10, 0, 0, 0)),
          endTime: new Date(new Date().setHours(11, 0, 0, 0)),
          isBusy: true,
        },
      ];

      // Get tasks from Supabase
      // For now, use sample data if no user
      const sampleTasks: Task[] = [
        {
          id: '1',
          userId: '1',
          title: 'Review project proposal',
          duration: 30,
          priority: 'high',
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          userId: '1',
          title: 'Write follow-up emails',
          duration: 20,
          priority: 'medium',
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          userId: '1',
          title: 'Plan next sprint',
          duration: 45,
          priority: 'medium',
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '4',
          userId: '1',
          title: 'Update documentation',
          duration: 30,
          priority: 'low',
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const queue = await generateFocusQueue(sampleTasks, mockCalendar);
      setFocusTasks(queue);
    } catch (error) {
      console.error('Error loading focus queue:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadFocusQueue();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFocusQueue();
    setRefreshing(false);
  };

  const handleComplete = async (taskId: string) => {
    try {
      await completeTask(taskId);
      setFocusTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#6366f1';
    }
  };

  const renderItem = ({ item, index }: { item: FocusTask; index: number }) => (
    <View style={[styles.taskCard, item.startNow && styles.primaryCard]}>
      {item.startNow && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>START NOW</Text>
        </View>
      )}
      
      <View style={styles.taskHeader}>
        <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(item.priority) }]} />
        <Text style={styles.taskTitle}>{item.title}</Text>
      </View>
      
      <View style={styles.taskMeta}>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={16} color="#888" />
          <Text style={styles.metaText}>{item.duration} min</Text>
        </View>
        {item.scheduledTime && (
          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={16} color="#888" />
            <Text style={styles.metaText}>
              {format(new Date(item.scheduledTime), 'h:mm a')}
            </Text>
          </View>
        )}
      </View>
      
      {item.reason && (
        <Text style={styles.reason}>{item.reason}</Text>
      )}
      
      <TouchableOpacity 
        style={styles.completeButton}
        onPress={() => handleComplete(item.id)}
      >
        <Ionicons name="checkmark-circle" size={24} color="#22c55e" />
        <Text style={styles.completeText}>Mark Done</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Generating your focus queue...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Today's Focus</Text>
        <Text style={styles.date}>{format(new Date(), 'EEEE, MMMM d')}</Text>
      </View>

      {focusTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🎉</Text>
          <Text style={styles.emptyTitle}>All clear!</Text>
          <Text style={styles.emptyText}>Add some tasks to get started</Text>
        </View>
      ) : (
        <FlatList
          data={focusTasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#6366f1" />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  date: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  loadingText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 100,
  },
  list: {
    gap: 12,
  },
  taskCard: {
    backgroundColor: '#2a2a4e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  primaryCard: {
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  badge: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  taskMeta: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#888',
    fontSize: 14,
  },
  reason: {
    color: '#666',
    fontSize: 12,
    marginTop: 8,
    fontStyle: 'italic',
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#3a3a5e',
  },
  completeText: {
    color: '#22c55e',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  emptyText: {
    color: '#888',
    marginTop: 8,
  },
});
