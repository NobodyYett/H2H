import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { radius, spacing, typography } from '../theme/tokens';

interface PromptCardProps {
  question: string;
  category?: string;
  onPress?: () => void;
  compact?: boolean;
}

export const PromptCard: React.FC<PromptCardProps> = ({ question, category, onPress, compact }) => {
  const { colors } = useTheme();
  const Card = onPress ? TouchableOpacity : View;

  return (
    <Card
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        compact && styles.compact,
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {category && (
        <View style={styles.categoryPill}>
          <Text style={[styles.categoryText, { color: colors.text2 }]}>
            {category}
          </Text>
        </View>
      )}
      <Text
        style={[
          compact ? styles.questionCompact : styles.question,
          { color: colors.text },
        ]}
        numberOfLines={compact ? 2 : undefined}
      >
        {question}
      </Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.card,
    borderWidth: 1,
    padding: spacing.lg,
    minHeight: 200,
    justifyContent: 'center',
  },
  compact: {
    minHeight: 0,
    padding: spacing.md,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: spacing.md,
  },
  categoryText: {
    fontSize: typography.small.fontSize,
    fontWeight: '500',
  },
  question: {
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 32,
    textAlign: 'center',
  },
  questionCompact: {
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight,
  },
});
