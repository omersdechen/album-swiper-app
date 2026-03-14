import React, { useState } from 'react';
import { StyleSheet, FlatList, Dimensions, View, TouchableOpacity, Modal, Alert } from 'react-native';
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
  {
    id: '8',
    uri: 'https://picsum.photos/400/600?random=8',
    width: 400,
    height: 600,
  },
];

export default function ReviewScreen() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [fullScreenImage, setFullScreenImage] = useState<Photo | null>(null);

  const toggleSelection = (photoId: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedIds(newSelected);
  };

  const removeSelectedPhotos = () => {
    if (selectedIds.size === 0) {
      Alert.alert('No Selection', 'Please select photos to remove.');
      return;
    }

    Alert.alert(
      'Remove Photos',
      `Remove ${selectedIds.size} selected photo${selectedIds.size > 1 ? 's' : ''} from album?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            // In a real app, this would update the global state
            Alert.alert('Success', `${selectedIds.size} photo${selectedIds.size > 1 ? 's' : ''} removed from album.`);
            setSelectedIds(new Set());
          }
        }
      ]
    );
  };

  const renderPhoto = ({ item }: { item: Photo }) => {
    const isSelected = selectedIds.has(item.id);

    return (
      <TouchableOpacity
        style={[styles.photoContainer, isSelected && styles.selectedPhoto]}
        onPress={() => setFullScreenImage(item)}
        onLongPress={() => toggleSelection(item.id)}
        activeOpacity={0.7}
      >
        <Image
          source={{ uri: item.uri }}
          style={styles.photo}
          contentFit="cover"
        />
        {isSelected && (
          <View style={styles.selectionOverlay}>
            <IconSymbol name="chevron.right" size={24} color="white" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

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

      <ThemedView style={styles.subHeader}>
        <ThemedText type="subtitle" style={styles.count}>
          {selectedPhotos.length} photos selected
        </ThemedText>
        {selectedIds.size > 0 && (
          <TouchableOpacity
            style={styles.removeButton}
            onPress={removeSelectedPhotos}
          >
            <ThemedText style={styles.removeButtonText}>
              Remove ({selectedIds.size})
            </ThemedText>
          </TouchableOpacity>
        )}
      </ThemedView>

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
          Long press photos to select multiple. Tap to view full size.
        </ThemedText>
      </ThemedView>

      {/* Full Screen Image Modal */}
      <Modal
        visible={fullScreenImage !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setFullScreenImage(null)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.modalCloseButton}
            onPress={() => setFullScreenImage(null)}
          >
            <IconSymbol name="chevron.left" size={30} color="white" />
          </TouchableOpacity>
          {fullScreenImage && (
            <Image
              source={{ uri: fullScreenImage.uri }}
              style={styles.fullScreenImage}
              contentFit="contain"
            />
          )}
        </View>
      </Modal>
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
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  count: {
    fontSize: 18,
  },
  removeButton: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  photoGrid: {
    paddingHorizontal: 20,
  },
  photoContainer: {
    position: 'relative',
    margin: 5,
  },
  photo: {
    width: imageSize,
    height: imageSize,
    borderRadius: 8,
  },
  selectedPhoto: {
    opacity: 0.7,
  },
  selectionOverlay: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(76, 205, 196, 0.9)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    opacity: 0.7,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 10,
  },
  fullScreenImage: {
    width: width,
    height: width * 1.5,
  },
});