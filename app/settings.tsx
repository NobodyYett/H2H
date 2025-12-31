import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../src/components/Screen';
import { useTheme } from '../src/theme/ThemeProvider';
import { spacing, typography, radius } from '../src/theme/tokens';

const SettingItem = ({ label, colors, onPress, showBorder }: any) => (
  <TouchableOpacity
    style={[
      styles.option,
      showBorder && styles.optionBorder,
      { borderBottomColor: colors.border },
    ]}
    onPress={onPress}
  >
    <Text style={[styles.optionLabel, { color: colors.text }]}>{label}</Text>
    <Text style={[styles.arrow, { color: colors.text2 }]}>›</Text>
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, mode, setMode } = useTheme();

  const themeOptions: Array<{ label: string; value: 'system' | 'light' | 'dark' }> = [
    { label: 'System', value: 'system' },
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
  ];

  return (
    <Screen>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {themeOptions.map((option, index) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.option,
                  index !== themeOptions.length - 1 && styles.optionBorder,
                  { borderBottomColor: colors.border },
                ]}
                onPress={() => setMode(option.value)}
              >
                <Text style={[styles.optionLabel, { color: colors.text }]}>
                  {option.label}
                </Text>
                {mode === option.value && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Support</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SettingItem label="Restore purchases" colors={colors} onPress={() => {}} showBorder />
            <SettingItem label="Send feedback" colors={colors} onPress={() => {}} showBorder />
            <SettingItem label="Privacy policy" colors={colors} onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.versionText, { color: colors.text2 }]}>
            Version 1.0.0
          </Text>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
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
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
  },
  placeholder: {
    width: 40,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  card: {
    borderRadius: radius.card,
    borderWidth: 1,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    minHeight: 52,
  },
  optionBorder: {
    borderBottomWidth: 1,
  },
  optionLabel: {
    fontSize: typography.body.fontSize,
  },
  checkmark: {
    fontSize: 20,
    color: '#8B5CF6',
  },
  arrow: {
    fontSize: 24,
  },
  versionText: {
    fontSize: typography.small.fontSize,
    textAlign: 'center',
  },
});
