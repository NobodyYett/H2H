import React from 'react';
import { View, Text, StyleSheet, Share, Alert } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { PromptCard } from '../../src/components/PromptCard';
import { IconButton } from '../../src/components/IconButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { getPromptsByCategory, categoryInfo } from '../../src/data/prompts';
import { spacing, typography } from '../../src/theme/tokens';

export default function SessionScreen() {
  const { colors } = useTheme();
  const activeCategory = useAppStore(state => state.activeCategory);
  const categoryProgress = useAppStore(state => state.categoryProgress);
  const toggleSaved = useAppStore(state => state.toggleSaved);
  const isSaved = useAppStore(state => state.isSaved);
  const setCategoryProgress = useAppStore(state => state.setCategoryProgress);

  if (!activeCategory) {
    return (
      <Screen>
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.text2 }]}>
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
    toggleSaved(currentPrompt.id);
  };

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.categoryLabel, { color: colors.text2 }]}>
            {categoryInfo[activeCategory].title} • {currentIndex + 1}/{prompts.length}
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <PromptCard question={currentPrompt.question} />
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
  },
  categoryLabel: {
    fontSize: typography.small.fontSize,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: spacing.xl,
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
  },
});
