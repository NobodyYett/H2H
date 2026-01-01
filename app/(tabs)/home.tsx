import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Screen } from '../../src/components/Screen';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { getDailyPrompt } from '../../src/data/prompts';
import { spacing } from '../../src/theme/tokens';

type BatteryLevel = 'green' | 'amber' | 'blue' | null;

export default function HomeScreen() {
  const router = useRouter();
  const { colors, colorScheme } = useTheme();
  const setActiveCategory = useAppStore(state => state.setActiveCategory);
  const setCategoryProgress = useAppStore(state => state.setCategoryProgress);
  const batteryLevel = useAppStore(state => state.batteryLevel);
  const setBatteryLevel = useAppStore(state => state.setBatteryLevel);
  const humanHours = useAppStore(state => state.humanHours);
  const addConnection = useAppStore(state => state.addConnection);
  
  const [showModal, setShowModal] = React.useState(false);
  const [connectionName, setConnectionName] = React.useState('');
  const [connectionFeeling, setConnectionFeeling] = React.useState('');

  const dailyPrompt = getDailyPrompt();

  const handleStartSession = () => {
    router.push('/categories');
  };

  const handleDailyPrompt = () => {
    setActiveCategory(dailyPrompt.category);
    setCategoryProgress(dailyPrompt.category, 0);
    router.push('/(tabs)/session');
  };

  const handleSettings = () => {
    router.push('/settings');
  };

  const handleAddHumanHour = () => {
    setShowModal(true);
  };

  const handleSaveConnection = () => {
    if (connectionName.trim()) {
      addConnection({
        name: connectionName.trim(),
        feeling: connectionFeeling.trim() || undefined,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setShowModal(false);
      setConnectionName('');
      setConnectionFeeling('');
    } else {
      Alert.alert('Please enter a name', 'Who did you connect with?');
    }
  };

  const handleBatterySelect = (level: BatteryLevel) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setBatteryLevel(level);
  };

  const batteryOptions = [
    { level: 'green' as const, emoji: '🟢', label: 'SOCIAL' },
    { level: 'amber' as const, emoji: '🟡', label: 'LOW-KEY' },
    { level: 'blue' as const, emoji: '🔵', label: 'NEED SUPPORT' },
  ];

  const isDark = colorScheme === 'dark';

  return (
    <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.logoText, { color: isDark ? '#A0A0A8' : colors.text }]}>
            H2H
          </Text>
          <TouchableOpacity onPress={handleSettings} style={styles.settingsButton}>
            <Text style={[styles.settingsIcon, { opacity: isDark ? 0.5 : 0.7 }]}>
              ⚙️
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.essentialistSection}>
          <Text style={[styles.essentialistText, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
            A quiet space for deep conversation and personal clarity.
          </Text>
          <Text style={[styles.essentialistText, { color: isDark ? '#9CA3AF' : '#6B7280', marginTop: 16 }]}>
            Move away from the noise and back to what is real.
          </Text>
        </View>

        <View style={styles.batterySection}>
          <Text style={[styles.batteryTitle, { color: isDark ? '#6B7280' : colors.text2 }]}>
            HOW IS YOUR BATTERY TODAY?
          </Text>
          <View style={styles.batteryOptions}>
            {batteryOptions.map((option) => (
              <TouchableOpacity
                key={option.level}
                style={[
                  styles.batteryOption,
                  batteryLevel === option.level && styles.batteryOptionSelected,
                  { 
                    borderColor: batteryLevel === option.level 
                      ? (isDark ? '#FFFFFF' : colors.text)
                      : (isDark ? '#2A2A2E' : '#E5E7EB')
                  }
                ]}
                onPress={() => handleBatterySelect(option.level)}
                activeOpacity={0.7}
              >
                <Text style={styles.batteryEmoji}>{option.emoji}</Text>
                <Text style={[
                  styles.batteryLabel, 
                  { 
                    color: isDark ? '#6B7280' : colors.text2,
                    opacity: batteryLevel === option.level ? 1 : 0.6
                  }
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[
          styles.pulseCard,
          { 
            backgroundColor: isDark ? 'transparent' : colors.surface,
            borderColor: isDark ? '#1F1F23' : colors.border 
          }
        ]}>
          <Text style={[styles.pulseLabel, { color: isDark ? '#6B7280' : colors.text2 }]}>
            TODAY'S PULSE
          </Text>
          <Text style={[styles.pulseQuestion, { color: isDark ? '#E5E7EB' : colors.text }]}>
            {dailyPrompt.question}
          </Text>
          <Text style={[styles.pulseHint, { color: isDark ? '#4B5563' : colors.text2 }]}>
            Share your answer to see what others said
          </Text>
        </View>

        <View style={[
          styles.humanHoursCard,
          { 
            backgroundColor: isDark ? 'transparent' : colors.surface,
            borderColor: isDark ? '#1F1F23' : colors.border 
          }
        ]}>
          <View style={styles.humanHoursHeader}>
            <Text style={[styles.humanHoursLabel, { color: isDark ? '#6B7280' : colors.text2 }]}>
              HUMAN HOURS
            </Text>
            <TouchableOpacity 
              style={[styles.addButton, { borderColor: isDark ? '#1F1F23' : colors.border }]}
              onPress={handleAddHumanHour}
              activeOpacity={0.7}
            >
              <Text style={[styles.addButtonText, { color: isDark ? '#9CA3AF' : colors.text }]}>
                +
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={[styles.humanHoursValue, { color: isDark ? '#FFFFFF' : colors.text }]}>
            {humanHours}
          </Text>
          <Text style={[styles.humanHoursSubtext, { color: isDark ? '#4B5563' : colors.text2 }]}>
            deep connections this month
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="Start a session" onPress={handleStartSession} />
        </View>
      </ScrollView>

      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: isDark ? '#000000' : colors.bg }]}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Text style={[styles.modalCancel, { color: isDark ? '#6B7280' : colors.text2 }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <Text style={[styles.modalTitle, { color: isDark ? '#E5E7EB' : colors.text }]}>
              Add Connection
            </Text>
            <TouchableOpacity onPress={handleSaveConnection}>
              <Text style={styles.modalSave}>Save</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <Text style={[styles.inputLabel, { color: isDark ? '#9CA3AF' : colors.text }]}>
              Who did you connect with?
            </Text>
            <TextInput
              style={[
                styles.input,
                { 
                  backgroundColor: isDark ? '#1F1F23' : colors.surface,
                  color: isDark ? '#E5E7EB' : colors.text,
                  borderColor: isDark ? '#2A2A2E' : colors.border
                }
              ]}
              value={connectionName}
              onChangeText={setConnectionName}
              placeholder="Name or relationship"
              placeholderTextColor={isDark ? '#4B5563' : '#9CA3AF'}
              autoFocus
            />

            <Text style={[styles.inputLabel, { color: isDark ? '#9CA3AF' : colors.text, marginTop: 24 }]}>
              How did it feel?
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                { 
                  backgroundColor: isDark ? '#1F1F23' : colors.surface,
                  color: isDark ? '#E5E7EB' : colors.text,
                  borderColor: isDark ? '#2A2A2E' : colors.border
                }
              ]}
              value={connectionFeeling}
              onChangeText={setConnectionFeeling}
              placeholder="Optional reflection..."
              placeholderTextColor={isDark ? '#4B5563' : '#9CA3AF'}
              multiline
              numberOfLines={4}
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 48,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '300',
    letterSpacing: 2,
  },
  settingsButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 20,
  },
  essentialistSection: {
    marginBottom: 64,
    paddingHorizontal: 8,
  },
  essentialistText: {
    fontSize: 17,
    fontWeight: '300',
    lineHeight: 28,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  batterySection: {
    marginBottom: 40,
  },
  batteryTitle: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 20,
  },
  batteryOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  batteryOption: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    minWidth: 100,
  },
  batteryOptionSelected: {
    borderWidth: 1.5,
  },
  batteryEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  batteryLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
  pulseCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    marginBottom: 24,
  },
  pulseLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  pulseQuestion: {
    fontSize: 18,
    fontWeight: '400',
    lineHeight: 28,
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  pulseHint: {
    fontSize: 13,
    fontWeight: '300',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  humanHoursCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    marginBottom: 40,
  },
  humanHoursHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  humanHoursLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: '300',
  },
  humanHoursValue: {
    fontSize: 56,
    fontWeight: '200',
    textAlign: 'center',
    marginBottom: 4,
  },
  humanHoursSubtext: {
    fontSize: 13,
    fontWeight: '300',
    textAlign: 'center',
  },
  actions: {
    marginBottom: spacing.lg,
  },
  modalContainer: {
    flex: 1,
    paddingTop: 60,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  modalCancel: {
    fontSize: 16,
    fontWeight: '400',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  modalSave: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  modalContent: {
    padding: 24,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '400',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontWeight: '300',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
});
