import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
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
  const [batteryLevel, setBatteryLevel] = useState<BatteryLevel>(null);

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
                onPress={() => setBatteryLevel(option.level)}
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
          <Text style={[styles.humanHoursLabel, { color: isDark ? '#6B7280' : colors.text2 }]}>
            HUMAN HOURS
          </Text>
          <Text style={[styles.humanHoursValue, { color: isDark ? '#FFFFFF' : colors.text }]}>
            3
          </Text>
          <Text style={[styles.humanHoursSubtext, { color: isDark ? '#4B5563' : colors.text2 }]}>
            deep connections this month
          </Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="Start a session" onPress={handleStartSession} />
        </View>
      </ScrollView>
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
    alignItems: 'center',
    marginBottom: 40,
  },
  humanHoursLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  humanHoursValue: {
    fontSize: 56,
    fontWeight: '200',
    marginBottom: 4,
  },
  humanHoursSubtext: {
    fontSize: 13,
    fontWeight: '300',
  },
  actions: {
    marginBottom: spacing.lg,
  },
});
