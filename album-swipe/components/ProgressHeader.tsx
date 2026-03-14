import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface ProgressHeaderProps {
  current: number;
  total: number;
  selected: number;
}

export function ProgressHeader({ current, total, selected }: ProgressHeaderProps) {
  return (
    <View style={styles.container}>
      <ThemedText type="subtitle" style={styles.progress}>
        {current} / {total}
      </ThemedText>
      <ThemedText type="defaultSemiBold" style={styles.selected}>
        Selected: {selected}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  progress: {
    fontSize: 18,
  },
  selected: {
    fontSize: 16,
  },
});