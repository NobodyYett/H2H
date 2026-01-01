import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Share, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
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
  const { colors, colorScheme } = useTheme();
  const toggleSaved = useAppStore(state => state.toggleSaved);
  const getPromptNote = useAppStore(state => state.getPromptNote);
  const setPromptNote = useAppStore(state => state.setPromptNote);

  const [note, setNote] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  const isDark = colorScheme === 'dark';
  const prompt = getPromptById(id);

  useEffect(() => {
    if (prompt) {
      const savedNote = getPromptNote(prompt.id);
      setNote(savedNote);
    }
  }, [prompt?.id]);

  if (!prompt) {
    return (
      <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
        <View style={styles.container}>
          <Text style={[styles.errorText, { color: isDark ? '#6B7280' : colors.text2 }]}>
            Prompt not found
          </Text>
        </View>
      </Screen>
    );
  }

  const handleShare = async () => {
    try {
      const message = note 
        ? `H2H Prompt: ${prompt.question}\n\nMy reflection: ${note}`
        : `H2H Prompt: ${prompt.question}`;
      await Share.share({ message });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleRemove = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    toggleSaved(prompt.id);
    router.back();
  };

  const handleClose = () => {
    if (hasChanges) {
      setPromptNote(prompt.id, note);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    router.back();
  };

  const handleNoteChange = (text: string) => {
    setNote(text);
    setHasChanges(true);
  };

  return (
    <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollContainer}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={[styles.closeIcon, { color: isDark ? '#9CA3AF' : colors.text }]}>
                ×
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.categoryPill}>
              <Text style={[styles.categoryText, { color: isDark ? '#6B7280' : colors.text2 }]}>
                {categoryInfo[prompt.category].title.toUpperCase()}
              </Text>
            </View>

            <Text style={[styles.question, { color: isDark ? '#E5E7EB' : colors.text }]}>
              {prompt.question}
            </Text>
          </View>

          <View style={styles.noteSection}>
            <Text style={[styles.noteLabel, { color: isDark ? '#9CA3AF' : colors.text }]}>
              Your reflection
            </Text>
            <TextInput
              style={[
                styles.noteInput,
                { 
                  backgroundColor: isDark ? '#1F1F23' : colors.surface,
                  color: isDark ? '#E5E7EB' : colors.text,
                  borderColor: isDark ? '#2A2A2E' : colors.border
                }
              ]}
              value={note}
              onChangeText={handleNoteChange}
              placeholder="What thoughts does this bring up for you?"
              placeholderTextColor={isDark ? '#4B5563' : '#9CA3AF'}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
            {hasChanges && (
              <Text style={[styles.saveHint, { color: isDark ? '#6B7280' : colors.text2 }]}>
                Changes will be saved when you close
              </Text>
            )}
          </View>

          <View style={styles.actions}>
            <SecondaryButton title="Share" onPress={handleShare} />
            <View style={{ height: spacing.md }} />
            <PrimaryButton title="Remove from saved" onPress={handleRemove} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
  },
  container: {
    padding: spacing.lg,
    paddingBottom: 100,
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
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  categoryPill: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: radius.small,
    marginBottom: spacing.lg,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
  question: {
    fontSize: 22,
    fontWeight: '400',
    lineHeight: 34,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
    letterSpacing: 0.3,
  },
  noteSection: {
    marginBottom: spacing.xl,
  },
  noteLabel: {
    fontSize: 15,
    fontWeight: '400',
    marginBottom: spacing.sm,
  },
  noteInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontWeight: '300',
    minHeight: 140,
    lineHeight: 24,
  },
  saveHint: {
    fontSize: 12,
    fontWeight: '300',
    fontStyle: 'italic',
    marginTop: spacing.sm,
  },
  actions: {
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
    fontWeight: '300',
  },
});
