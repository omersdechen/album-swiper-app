import React from 'react';
import { StyleSheet, FlatList, Dimensions, View } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Photo } from '@/data/photos';

const { width } = Dimensions.get('window');
const numColumns = 3;
const imageSize = (width - 40) / numColumns - 10;

// For demo purposes, we'll use a global state or context
// In a real app, you'd use proper state management
// For now, we'll show a placeholder
const selectedPhotos: Photo[] = [
  {
    id: '2',
    uri: 'https://picsum.photos/400/600?random=2',
    width: 400,
    height: 600,
  },
  {
    id: '4',
    uri: 'https://picsum.photos/400/600?random=4',
    width: 400,
    height: 600,
  },
  {
    id: '6',
    uri: 'https://picsum.photos/400/600?random=6',
    width: 400,
    height: 600,
  },
];

export default function ReviewScreen() {
  const renderPhoto = ({ item }: { item: Photo }) => (
    <Image
      source={{ uri: item.uri }}
      style={styles.photo}
      contentFit="cover"
    />
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <Link href="/" style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color="#007AFF" />
        </Link>
        <ThemedText type="title" style={styles.title}>
          Selected Photos
        </ThemedText>
        <View style={styles.placeholder} />
      </ThemedView>

      <ThemedText type="subtitle" style={styles.count}>
        {selectedPhotos.length} photos selected
      </ThemedText>

      <FlatList
        data={selectedPhotos}
        renderItem={renderPhoto}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.photoGrid}
        showsVerticalScrollIndicator={false}
      />

      <ThemedView style={styles.footer}>
        <ThemedText type="defaultSemiBold" style={styles.footerText}>
          Ready to create album with these {selectedPhotos.length} photos?
        </ThemedText>
        {/* In Phase 3, add create album functionality */}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
  },
  backButton: {
    padding: 10,
  },
  title: {
    fontSize: 24,
  },
  placeholder: {
    width: 44,
  },
  count: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 18,
  },
  photoGrid: {
    paddingHorizontal: 20,
  },
  photo: {
    width: imageSize,
    height: imageSize,
    margin: 5,
    borderRadius: 8,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 16,
  },
});