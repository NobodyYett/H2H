import React from 'react';
import { View, Text, StyleSheet, Share, Alert, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Screen } from '../../src/components/Screen';
import { IconButton } from '../../src/components/IconButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { getPromptsByCategory, categoryInfo } from '../../src/data/prompts';
import { spacing, typography } from '../../src/theme/tokens';

export default function SessionScreen() {
  const { colors, colorScheme } = useTheme();
  const activeCategory = useAppStore(state => state.activeCategory);
  const categoryProgress = useAppStore(state => state.categoryProgress);
  const toggleSaved = useAppStore(state => state.toggleSaved);
  const isSaved = useAppStore(state => state.isSaved);
  const setCategoryProgress = useAppStore(state => state.setCategoryProgress);

  const isDark = colorScheme === 'dark';

  if (!activeCategory) {
    return (
      <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: isDark ? '#6B7280' : colors.text2 }]}>
            Choose a category to start a session.
          </Text>
        </View>
      </Screen>
    );
  }

  const prompts = getPromptsByCategory(activeCategory);
  const currentIndex = categoryProgress[activeCategory];
  const currentPrompt = prompts[currentIndex];
  const isCurrentSaved = isSaved(currentPrompt.id);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < prompts.length - 1) {
      setCategoryProgress(activeCategory, currentIndex + 1);
    } else {
      Alert.alert('Session Complete', 'You have reached the end of this category!');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `H2H Prompt: ${currentPrompt.question}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleToggleSave = () => {
    Haptics.notificationAsync(
      isCurrentSaved 
        ? Haptics.NotificationFeedbackType.Warning
        : Haptics.NotificationFeedbackType.Success
    );
    toggleSaved(currentPrompt.id);
  };

  return (
    <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.categoryLabel, { color: isDark ? '#6B7280' : colors.text2 }]}>
            {categoryInfo[activeCategory].title.toUpperCase()} • {currentIndex + 1}/{prompts.length}
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <View style={[
            styles.promptCard,
            { 
              backgroundColor: isDark ? 'transparent' : colors.surface,
              borderColor: isDark ? '#1F1F23' : colors.border 
            }
          ]}>
            <Text style={[
              styles.question,
              { color: isDark ? '#E5E7EB' : colors.text }
            ]}>
              {currentPrompt.question}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <IconButton
            icon={isCurrentSaved ? '⭐️' : '☆'}
            onPress={handleToggleSave}
            active={isCurrentSaved}
          />
          <IconButton icon="🔗" onPress={handleShare} />
          <IconButton icon="→" onPress={handleNext} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.md,
  },
  categoryLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  promptCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 32,
    minHeight: 280,
    justifyContent: 'center',
  },
  question: {
    fontSize: 22,
    fontWeight: '400',
    lineHeight: 36,
    textAlign: 'center',
    letterSpacing: 0.3,
    ...Platform.select({
      ios: {
        fontFamily: 'Georgia',
      },
      android: {
        fontFamily: 'serif',
      },
    }),
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
    fontWeight: '300',
  },
});
