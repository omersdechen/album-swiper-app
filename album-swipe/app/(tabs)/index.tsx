import React, { useState, useCallback } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { samplePhotos, Photo } from '@/data/photos';
import { SwipeCard } from '@/components/SwipeCard';
import { ProgressHeader } from '@/components/ProgressHeader';
import { ActionBar } from '@/components/ActionBar';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

type Decision = 'keep' | 'skip';

interface HistoryItem {
  photoId: string;
  decision: Decision;
}

export default function SortScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhotos, setSelectedPhotos] = useState<Photo[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const currentPhoto = samplePhotos[currentIndex];
  const isFinished = currentIndex >= samplePhotos.length;

  const makeDecision = useCallback((decision: Decision) => {
    if (!currentPhoto) return;

    const newHistoryItem: HistoryItem = {
      photoId: currentPhoto.id,
      decision,
    };

    setHistory(prev => [...prev, newHistoryItem]);

    if (decision === 'keep') {
      setSelectedPhotos(prev => [...prev, currentPhoto]);
    }

    setCurrentIndex(prev => prev + 1);
  }, [currentPhoto]);

  const handleSwipeLeft = useCallback(() => {
    makeDecision('skip');
  }, [makeDecision]);

  const handleSwipeRight = useCallback(() => {
    makeDecision('keep');
  }, [makeDecision]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;

    const lastAction = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));

    if (lastAction.decision === 'keep') {
      setSelectedPhotos(prev => prev.filter(photo => photo.id !== lastAction.photoId));
    }

    setCurrentIndex(prev => Math.max(0, prev - 1));
  }, [history]);

  const canUndo = history.length > 0;

  if (isFinished) {
    return (
      <ThemedView style={styles.finishedContainer}>
        <ThemedText type="title">Sorting Complete!</ThemedText>
        <ThemedText type="subtitle">
          Selected {selectedPhotos.length} out of {samplePhotos.length} photos
        </ThemedText>
        <Link href="/review" style={styles.reviewButton}>
          <ThemedText type="defaultSemiBold" style={styles.reviewButtonText}>
            Review Selected Photos
          </ThemedText>
        </Link>
        <TouchableOpacity
          style={styles.restartButton}
          onPress={() => {
            setCurrentIndex(0);
            setSelectedPhotos([]);
            setHistory([]);
          }}
        >
          <ThemedText type="defaultSemiBold" style={styles.restartButtonText}>
            Start Over
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ProgressHeader
        current={currentIndex + 1}
        total={samplePhotos.length}
        selected={selectedPhotos.length}
      />

      <View style={styles.cardContainer}>
        {currentPhoto && (
          <SwipeCard
            photo={currentPhoto}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
          />
        )}
      </View>

      <ActionBar
        onKeep={handleSwipeRight}
        onSkip={handleSwipeLeft}
        onUndo={handleUndo}
        canUndo={canUndo}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  reviewButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  reviewButtonText: {
    color: 'white',
    fontSize: 16,
  },
  restartButton: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 10,
  },
  restartButtonText: {
    color: 'white',
    fontSize: 16,
  },
});
