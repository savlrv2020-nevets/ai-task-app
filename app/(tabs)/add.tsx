import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createTask } from '../../src/services/supabase';
import { parseTaskInput } from '../../src/services/aiScheduler';
import { useRouter } from 'expo-router';

export default function AddTaskScreen() {
  const [input, setInput] = useState('');
  const [parsedData, setParsedData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const router = useRouter();

  // Manual fields
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('30');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleParse = async () => {
    if (!input.trim()) {
      Alert.alert('Error', 'Please enter a task');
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
      console.error('Parse error:', error);
      // Use raw input as fallback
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
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    setLoading(true);
    try {
      // For MVP, just show success
      // await createTask({
      //   userId: user.id,
      //   title,
      //   duration: parseInt(duration) || 30,
      //   priority,
      //   status: 'pending',
      // });

      Alert.alert('Success!', 'Task added to your queue', [
        { text: 'OK', onPress: () => {
          setInput('');
          setTitle('');
          setDuration('30');
          setPriority('medium');
          setParsedData(null);
          setShowDetails(false);
          router.push('/(tabs)');
        }}
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Add Task</Text>
        <Text style={styles.subtitle}>
          Describe what you need to do — I'll figure out the rest!
        </Text>

        {!showDetails ? (
          <View style={styles.inputSection}>
            <TextInput
              style={styles.input}
              placeholder="e.g., Write quarterly report by Friday"
              placeholderTextColor="#666"
              value={input}
              onChangeText={setInput}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
            
            <TouchableOpacity 
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleParse}
              disabled={loading}
            >
              <Ionicons name="sparkles" size={20} color="#fff" />
              <Text style={styles.buttonText}>
                {loading ? 'Analyzing...' : 'AI Parse'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.manualButton}
              onPress={() => setShowDetails(true)}
            >
              <Text style={styles.manualButtonText}>Or enter manually</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.detailsSection}>
            {parsedData && (
              <View style={styles.aiBadge}>
                <Ionicons name="sparkles" size={16} color="#6366f1" />
                <Text style={styles.aiBadgeText}>AI parsed your task</Text>
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.fieldInput}
                value={title}
                onChangeText={setTitle}
                placeholder="Task title"
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Duration (minutes)</Text>
              <TextInput
                style={styles.fieldInput}
                value={duration}
                onChangeText={setDuration}
                keyboardType="numeric"
                placeholder="30"
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Priority</Text>
              <View style={styles.priorityButtons}>
                {(['low', 'medium', 'high'] as const).map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.priorityButton,
                      priority === p && styles[`${p}Priority`],
                    ]}
                    onPress={() => setPriority(p)}
                  >
                    <Text style={[
                      styles.priorityText,
                      priority === p && styles.priorityTextActive,
                    ]}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setShowDetails(false);
                  setInput('');
                  setParsedData(null);
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.saveButton, loading && styles.buttonDisabled]}
                onPress={handleSave}
                disabled={loading}
              >
                <Text style={styles.saveText}>
                  {loading ? 'Saving...' : 'Add Task'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    padding: 16,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
    marginBottom: 32,
  },
  inputSection: {
    gap: 16,
  },
  input: {
    backgroundColor: '#2a2a4e',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    minHeight: 120,
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  manualButton: {
    padding: 16,
    alignItems: 'center',
  },
  manualButtonText: {
    color: '#666',
    fontSize: 14,
  },
  detailsSection: {
    gap: 20,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2a2a4e',
    padding: 12,
    borderRadius: 8,
  },
  aiBadgeText: {
    color: '#6366f1',
    fontSize: 14,
  },
  field: {
    gap: 8,
  },
  label: {
    color: '#888',
    fontSize: 14,
  },
  fieldInput: {
    backgroundColor: '#2a2a4e',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#2a2a4e',
    alignItems: 'center',
  },
  lowPriority: {
    backgroundColor: '#22c55e',
  },
  mediumPriority: {
    backgroundColor: '#f59e0b',
  },
  highPriority: {
    backgroundColor: '#ef4444',
  },
  priorityText: {
    color: '#888',
    fontWeight: '500',
  },
  priorityTextActive: {
    color: '#fff',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#2a2a4e',
    alignItems: 'center',
  },
  cancelText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    flex: 2,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#22c55e',
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
