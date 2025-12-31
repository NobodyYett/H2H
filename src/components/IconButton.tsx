import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { radius } from '../theme/tokens';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({ icon, onPress, active }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.border },
        active && styles.active,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.icon, active && styles.activeIcon]}>{icon}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 56,
    height: 56,
    borderRadius: radius.button,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  active: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  icon: {
    fontSize: 24,
  },
  activeIcon: {
    opacity: 1,
  },
});
