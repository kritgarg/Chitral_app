import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppColors } from '../constants/AppColors';
import { Images, CheckCircle, Download, ArrowLeft, FolderPlus, X } from 'lucide-react-native';

const mockPhotos = Array.from({ length: 24 }, (_, i) => ({ id: i, uri: `https://picsum.photos/200/200?random=${i}` }));

const colors = [AppColors.softBlueBg, AppColors.softRedBg, AppColors.softSandBg, AppColors.softGreenBg, '#E1BEE7', '#FFCCBC'];

export default function AllPhotosScreen({ navigation, route }) {
  const initialMode = route.params?.mode || 'view'; // 'view' or 'create'
  const [isSelectionMode, setIsSelectionMode] = useState(initialMode === 'create');
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState('');
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const togglePhotoSelection = (id) => {
    if (selectedPhotos.includes(id)) {
      setSelectedPhotos(selectedPhotos.filter(pid => pid !== id));
    } else {
      setSelectedPhotos([...selectedPhotos, id]);
    }
  };

  const selectAll = () => {
    if (selectedPhotos.length === mockPhotos.length) {
      setSelectedPhotos([]);
    } else {
      setSelectedPhotos(mockPhotos.map(p => p.id));
    }
  };

  const handleDownload = () => {
    Alert.alert('Download Started', `Downloading ${selectedPhotos.length} items...`);
    setIsSelectionMode(false);
    setSelectedPhotos([]);
  };

  const handleCreateAlbum = () => {
    if (selectedPhotos.length === 0) {
      Alert.alert('Select Photos', 'Please select at least one photo to create an album.');
      return;
    }
    setShowCreateModal(true);
  };

  const confirmCreateAlbum = () => {
    if (!newAlbumName.trim()) {
      Alert.alert('Name Required', 'Please enter an album name.');
      return;
    }
    Alert.alert('Success', `Album "${newAlbumName}" created with ${selectedPhotos.length} photos!`);
    setShowCreateModal(false);
    navigation.goBack();
  };

  const renderPhotoItem = ({ item }) => {
    const isSelected = selectedPhotos.includes(item.id);
    return (
      <TouchableOpacity 
        style={styles.photoItem} 
        activeOpacity={0.8}
        onPress={() => {
          if (isSelectionMode) {
            togglePhotoSelection(item.id);
          } else {
             // Viewer would go here
             if (initialMode === 'create') togglePhotoSelection(item.id); // Force selection in create mode
          }
        }}
        onLongPress={() => {
          if (!isSelectionMode) setIsSelectionMode(true);
          togglePhotoSelection(item.id);
        }}
      >
        <View style={[styles.photoPlaceholder, { backgroundColor: AppColors.border }, isSelected && styles.selectedPhoto]}>
          {isSelected ? (
            <View style={styles.checkIcon}>
              <CheckCircle size={24} color={AppColors.accentBlue} fill={AppColors.white} />
            </View>
          ) : (
            <Images size={24} color={AppColors.white} />
          )}
          {(isSelectionMode && !isSelected) && <View style={styles.selectionOverlay} />}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {initialMode === 'create' ? 'Select Photos for Album' : 'All Photos'}
        </Text>
        <TouchableOpacity onPress={() => setIsSelectionMode(!isSelectionMode)}>
             <Text style={styles.headerAction}>{isSelectionMode ? 'Cancel' : 'Select'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockPhotos}
        renderItem={renderPhotoItem}
        keyExtractor={item => item.id.toString()}
        numColumns={3}
        contentContainerStyle={styles.grid}
      />

      {/* Floating Action Bar */}
      {isSelectionMode && (
        <View style={styles.actionBar}>
           <View style={styles.selectionInfo}>
              <Text style={styles.countText}>{selectedPhotos.length} selected</Text>
              <TouchableOpacity onPress={selectAll}>
                  <Text style={styles.selectAllText}>
                    {selectedPhotos.length === mockPhotos.length ? 'Deselect All' : 'Select All'}
                  </Text>
              </TouchableOpacity>
           </View>

           {initialMode === 'create' ? (
              <TouchableOpacity 
                style={[styles.primaryButton, selectedPhotos.length === 0 && styles.disabledButton]}
                onPress={handleCreateAlbum}
                disabled={selectedPhotos.length === 0}
              >
                <FolderPlus size={20} color={AppColors.white} />
                <Text style={styles.buttonText}>Create Album</Text>
              </TouchableOpacity>
           ) : (
              <TouchableOpacity 
                style={[styles.primaryButton, selectedPhotos.length === 0 && styles.disabledButton]}
                onPress={handleDownload}
                disabled={selectedPhotos.length === 0}
              >
                <Download size={20} color={AppColors.white} />
                <Text style={styles.buttonText}>Download Selected</Text>
              </TouchableOpacity>
           )}
        </View>
      )}

      {/* Create Album Modal */}
      <Modal visible={showCreateModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Album</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <X size={24} color={AppColors.textSecondary} />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Album Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Summer Vacation"
              value={newAlbumName}
              onChangeText={setNewAlbumName}
            />

            <Text style={styles.label}>Color Tag</Text>
            <View style={styles.colorRow}>
              {colors.map((color, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={[styles.colorCircle, { backgroundColor: color }, selectedColor === color && styles.selectedColor]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>

            <TouchableOpacity style={styles.createButton} onPress={confirmCreateAlbum}>
              <Text style={styles.createButtonText}>Create Album</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.softBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  headerAction: {
    fontSize: 16,
    color: AppColors.accentBlue,
    fontWeight: '600',
  },
  grid: {
    padding: 8,
    gap: 8,
    paddingBottom: 100,
  },
  photoItem: {
    flex: 1/3,
    aspectRatio: 1,
    padding: 4,
  },
  photoPlaceholder: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  selectedPhoto: {
    borderWidth: 3,
    borderColor: AppColors.accentBlue,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'white',
    borderRadius: 12,
  },
  selectionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 16,
  },
  actionBar: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: AppColors.white,
    padding: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  selectionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  countText: {
    fontWeight: '600',
    color: AppColors.textPrimary,
  },
  selectAllText: {
    color: AppColors.accentBlue,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: AppColors.accentBlue,
    height: 50,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  disabledButton: {
    backgroundColor: AppColors.tabBarInactive,
  },
  buttonText: {
    color: AppColors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: AppColors.white,
    borderRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.textSecondary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: AppColors.softBackground,
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 24,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: AppColors.textPrimary,
  },
  createButton: {
    backgroundColor: AppColors.primaryRed, // Use a distinct color for creation
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: AppColors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
