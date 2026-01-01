import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../src/components/Screen';
import { PromptCard } from '../../src/components/PromptCard';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { getPromptById, categoryInfo } from '../../src/data/prompts';
import { spacing, typography } from '../../src/theme/tokens';

export default function SavedScreen() {
  const router = useRouter();
  const { colors, colorScheme } = useTheme();
  const savedPromptIds = useAppStore(state => state.savedPromptIds);
  const getPromptNote = useAppStore(state => state.getPromptNote);

  const isDark = colorScheme === 'dark';

  const savedPrompts = Array.from(savedPromptIds)
    .map(id => {
      const prompt = getPromptById(id);
      if (!prompt) return null;
      return {
        ...prompt,
        note: getPromptNote(id),
      };
    })
    .filter(Boolean);

  const handlePromptPress = (id: string) => {
    router.push(`/prompt/${id}`);
  };

  if (savedPrompts.length === 0) {
    return (
      <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
        <View style={styles.container}>
          <Text style={[styles.title, { color: isDark ? '#E5E7EB' : colors.text }]}>
            Saved Prompts
          </Text>
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: isDark ? '#6B7280' : colors.text2 }]}>
              No saved prompts yet.{'\n'}
              Tap the star during a session to save prompts.
            </Text>
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: isDark ? '#E5E7EB' : colors.text }]}>
          Saved Prompts
        </Text>
        <FlatList
          data={savedPrompts}
          keyExtractor={item => item!.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <PromptCard
                question={item!.question}
                category={categoryInfo[item!.category].title}
                onPress={() => handlePromptPress(item!.id)}
                compact
              />
              {item!.note && (
                <View style={[
                  styles.notePreview,
                  { 
                    backgroundColor: isDark ? '#1F1F23' : colors.surface,
                    borderColor: isDark ? '#2A2A2E' : colors.border 
                  }
                ]}>
                  <Text style={[styles.noteLabel, { color: isDark ? '#6B7280' : colors.text2 }]}>
                    NOTE
                  </Text>
                  <Text 
                    style={[styles.noteText, { color: isDark ? '#9CA3AF' : colors.text }]}
                    numberOfLines={2}
                  >
                    {item!.note}
                  </Text>
                </View>
              )}
            </View>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    marginBottom: spacing.lg,
    letterSpacing: 0.5,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  item: {
    marginBottom: spacing.md,
  },
  notePreview: {
    marginTop: spacing.sm,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
  },
  noteLabel: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  noteText: {
    fontSize: 14,
    fontWeight: '300',
    lineHeight: 20,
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
    lineHeight: 24,
    fontWeight: '300',
  },
});
