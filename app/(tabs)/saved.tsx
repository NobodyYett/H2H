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
  const { colors } = useTheme();
  const savedPromptIds = useAppStore(state => state.savedPromptIds);

  const savedPrompts = Array.from(savedPromptIds)
    .map(id => getPromptById(id))
    .filter(Boolean);

  const handlePromptPress = (id: string) => {
    router.push(`/prompt/${id}`);
  };

  if (savedPrompts.length === 0) {
    return (
      <Screen>
        <View style={styles.container}>
          <Text style={[styles.title, { color: colors.text }]}>Saved Prompts</Text>
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text2 }]}>
              No saved prompts yet.{'\n'}
              Tap the star during a session to save prompts.
            </Text>
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>Saved Prompts</Text>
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
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    marginBottom: spacing.lg,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  item: {
    marginBottom: spacing.md,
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
  },
});
