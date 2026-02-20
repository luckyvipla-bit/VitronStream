import React, { useState } from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';

interface TVFocusableProps {
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle;
  focusedStyle?: ViewStyle;
}

const TVFocusable: React.FC<TVFocusableProps> = ({ onPress, children, style, focusedStyle }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onPress={onPress}
      style={[
        styles.base,
        style,
        isFocused && styles.focused,
        isFocused && focusedStyle,
      ]}
    >
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 8,
    overflow: 'hidden',
  },
  focused: {
    borderColor: '#FFD700', // Thick yellow border for high visibility
    borderWidth: 4,
    transform: [{ scale: 1.05 }], // Slight scale up for focus
  },
});

export default TVFocusable;
