import React from 'react';
import { View, Text, StyleSheet, Share, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen } from '../../src/components/Screen';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { SecondaryButton } from '../../src/components/SecondaryButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { getPromptById, categoryInfo } from '../../src/data/prompts';
import { spacing, typography, radius } from '../../src/theme/tokens';

export default function PromptDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const toggleSaved = useAppStore(state => state.toggleSaved);

  const prompt = getPromptById(id);

  if (!prompt) {
    return (
      <Screen>
        <View style={styles.container}>
          <Text style={[styles.errorText, { color: colors.text2 }]}>
            Prompt not found
          </Text>
        </View>
      </Screen>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `H2H Prompt: ${prompt.question}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleRemove = () => {
    toggleSaved(prompt.id);
    router.back();
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Text style={styles.closeIcon}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.categoryPill}>
            <Text style={[styles.categoryText, { color: colors.text2 }]}>
              {categoryInfo[prompt.category].title}
            </Text>
          </View>

          <Text style={[styles.question, { color: colors.text }]}>
            {prompt.question}
          </Text>
        </View>

        <View style={styles.actions}>
          <SecondaryButton title="Share" onPress={handleShare} />
          <View style={{ height: spacing.md }} />
          <PrimaryButton title="Remove from saved" onPress={handleRemove} />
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
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: spacing.lg,
  },
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 36,
    fontWeight: '300',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryPill: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.small,
    marginBottom: spacing.lg,
  },
  categoryText: {
    fontSize: typography.small.fontSize,
    fontWeight: '600',
  },
  question: {
    fontSize: 24,
    fontWeight: '500',
    lineHeight: 34,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  actions: {
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
  },
});
