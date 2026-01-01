import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAppStore } from '../../src/store/useAppStore';
import { spacing } from '../../src/theme/tokens';

const slides = [
  {
    title: 'Welcome to H2H',
    subtitle: 'Heart to Heart',
    description: 'A quiet space for deep conversation and personal clarity. Move away from the noise and back to what is real.',
  },
  {
    title: 'No Feed. No Followers.',
    subtitle: 'Just You.',
    description: 'This is not social media. There are no likes, no comments, no algorithm. Just meaningful prompts designed to help you connect and grow.',
  },
  {
    title: 'Your Data Stays Yours',
    subtitle: 'Completely Private.',
    description: 'Everything is stored locally on your device. No accounts, no servers, no tracking. Your reflections belong to you.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors, colorScheme } = useTheme();
  const completeOnboarding = useAppStore(state => state.completeOnboarding);
  const [currentIndex, setCurrentIndex] = useState(0);

  const isDark = colorScheme === 'dark';
  const isLastSlide = currentIndex === slides.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      completeOnboarding();
      router.replace('/(tabs)/home');
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    router.replace('/(tabs)/home');
  };

  const progressPercent = ((currentIndex + 1) / slides.length) * 100;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000000' : colors.bg }]}>
      <View style={styles.header}>
        {!isLastSlide && (
          <TouchableOpacity onPress={handleSkip}>
            <Text style={[styles.skipText, { color: isDark ? '#6B7280' : colors.text2 }]}>
              Skip
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.slideContent}>
          <Text style={[styles.title, { color: isDark ? '#E5E7EB' : colors.text }]}>
            {slides[currentIndex].title}
          </Text>
          <Text style={[styles.subtitle, { color: isDark ? '#9CA3AF' : colors.text2 }]}>
            {slides[currentIndex].subtitle}
          </Text>
          <Text style={[styles.description, { color: isDark ? '#6B7280' : colors.text2 }]}>
            {slides[currentIndex].description}
          </Text>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: isDark ? '#1F1F23' : colors.border }]}>
              <View 
                style={[
                  styles.progressFill,
                  { backgroundColor: '#8B5CF6', width: `${progressPercent}%` }
                ]} 
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <PrimaryButton 
              title={isLastSlide ? 'Get Started' : 'Continue'} 
              onPress={handleNext} 
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    alignItems: 'flex-end',
    height: 100,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '400',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  slideContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    minHeight: 400,
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    textAlign: 'center',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  description: {
    fontSize: 17,
    fontWeight: '300',
    lineHeight: 28,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  bottomSection: {
    paddingTop: 20,
  },
  progressContainer: {
    marginBottom: spacing.xl,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  buttonContainer: {
    marginBottom: spacing.lg,
  },
});
