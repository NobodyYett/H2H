import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../src/components/Screen';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { categoryInfo, Category } from '../../src/data/prompts';
import { spacing, typography } from '../../src/theme/tokens';

export default function CategoriesScreen() {
  const router = useRouter();
  const { colors, colorScheme } = useTheme();
  const setActiveCategory = useAppStore(state => state.setActiveCategory);
  const setCategoryProgress = useAppStore(state => state.setCategoryProgress);

  const handleCategorySelect = (category: Category) => {
    setActiveCategory(category);
    setCategoryProgress(category, 0);
    router.push('/(tabs)/session');
  };

  const isDark = colorScheme === 'dark';
  const categories = Object.keys(categoryInfo) as Category[];

  return (
    <Screen style={{ backgroundColor: isDark ? '#000000' : colors.bg }}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={[styles.backIcon, { color: isDark ? '#9CA3AF' : colors.text }]}>←</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.title, { color: isDark ? '#E5E7EB' : colors.text }]}>
          Choose a category
        </Text>
        <Text style={[styles.subtitle, { color: isDark ? '#6B7280' : colors.text2 }]}>
          Select the mood for your conversation.
        </Text>

        <View style={styles.grid}>
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.bentoCard,
                index === 0 && styles.bentoCardPriority,
                { 
                  backgroundColor: isDark ? 'transparent' : colors.surface,
                  borderColor: isDark ? '#1F1F23' : colors.border 
                }
              ]}
              onPress={() => handleCategorySelect(category)}
              activeOpacity={0.7}
            >
              <Text style={styles.categoryIcon}>
                {categoryInfo[category].icon}
              </Text>
              <Text style={[styles.categoryTitle, { color: isDark ? '#E5E7EB' : colors.text }]}>
                {categoryInfo[category].title}
              </Text>
              <Text style={[styles.categoryDescription, { color: isDark ? '#6B7280' : colors.text2 }]}>
                {categoryInfo[category].description}
              </Text>
            </TouchableOpacity>
          ))}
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
    padding: spacing.lg,
    paddingBottom: 100,
  },
  header: {
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    fontWeight: '300',
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
    marginBottom: spacing.xs,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '300',
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  grid: {
    gap: spacing.md,
  },
  bentoCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: spacing.lg,
    minHeight: 120,
  },
  bentoCardPriority: {
    minHeight: 160,
    paddingVertical: spacing.xl,
  },
  categoryIcon: {
    fontSize: 40,
    marginBottom: spacing.md,
  },
  categoryTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: '400',
    marginBottom: spacing.xs,
    letterSpacing: 0.3,
  },
  categoryDescription: {
    fontSize: 14,
    fontWeight: '300',
    lineHeight: 20,
  },
});
