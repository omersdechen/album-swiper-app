import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface ActionBarProps {
  onKeep: () => void;
  onSkip: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export function ActionBar({ onKeep, onSkip, onUndo, canUndo }: ActionBarProps) {
  const tintColor = useThemeColor({}, 'tint');

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.skipButton]}
        onPress={onSkip}
        activeOpacity={0.7}
      >
        <IconSymbol name="chevron.left" size={30} color="white" />
        <ThemedText style={styles.buttonText}>Skip</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.undoButton, !canUndo && styles.disabledButton]}
        onPress={onUndo}
        disabled={!canUndo}
        activeOpacity={0.7}
      >
        <IconSymbol name="arrow.uturn.left" size={24} color={canUndo ? tintColor : '#ccc'} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.keepButton]}
        onPress={onKeep}
        activeOpacity={0.7}
      >
        <IconSymbol name="chevron.right" size={30} color="white" />
        <ThemedText style={styles.buttonText}>Keep</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  skipButton: {
    backgroundColor: '#ff6b6b',
  },
  undoButton: {
    backgroundColor: 'white',
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  keepButton: {
    backgroundColor: '#4ecdc4',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
});