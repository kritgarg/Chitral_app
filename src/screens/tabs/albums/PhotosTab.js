import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppColors } from '../../../constants/AppColors';
import { Folder, Images, Plus } from 'lucide-react-native';

const mockPhotos = Array.from({ length: 6 }, (_, i) => ({ id: i, uri: `https://picsum.photos/200/200?random=${i}` }));
const mockAlbums = [
  { id: 1, title: 'College Fest', count: 42, color: AppColors.softBlueBg },
  { id: 2, title: 'Wedding', count: 128, color: AppColors.softRedBg },
  { id: 3, title: 'Birthday', count: 15, color: AppColors.softSandBg },
];

export default function PhotosTab({ mode }) {
  const isAttendee = mode === 'attendee';
  const navigation = useNavigation();

  const renderPhotoItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.photoItem} 
      activeOpacity={0.8}
      // On press could open single viewer, but for now we focus on the "View All" flow
    >
      <View style={[styles.photoPlaceholder, { backgroundColor: AppColors.border }]}>
        <Images size={24} color={AppColors.white} />
         {/* In a real app, use Image source={item.uri} here */}
      </View>
    </TouchableOpacity>
  );

  const renderAlbumItem = ({ item }) => {
    if (item.isCreateAction) {
      return (
         <TouchableOpacity 
          style={[styles.albumCard, styles.createAlbumCard]} 
          activeOpacity={0.7}
          onPress={() => navigation.navigate('AllPhotos', { mode: 'create' })}
        >
          <View style={styles.createIconContainer}>
            <Plus size={32} color={AppColors.accentBlue} />
          </View>
          <Text style={[styles.albumTitle, { color: AppColors.accentBlue }]}>New Album</Text>
          <Text style={styles.albumCount}>Create & Select</Text>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity style={styles.albumCard} activeOpacity={0.9}>
        <View style={[styles.albumIcon, { backgroundColor: item.color }]}>
          <Folder size={24} color={AppColors.textSecondary} />
        </View>
        <Text style={styles.albumTitle}>{item.title}</Text>
        <Text style={styles.albumCount}>{item.count} items</Text>
      </TouchableOpacity>
    );
  };
  
  // Append "Create" action to albums list
  const albumsWithCreate = [{ id: 'create', isCreateAction: true }, ...mockAlbums];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>{isAttendee ? 'My Photos' : 'Event Photos'}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AllPhotos', { mode: 'view' })}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={mockPhotos} // Already sliced to 6
        renderItem={renderPhotoItem}
        keyExtractor={item => item.id.toString()}
        numColumns={3}
        contentContainerStyle={styles.grid}
        style={{ flexGrow: 0 }}
      />
      
      <Text style={[styles.sectionTitle, { marginTop: 24, marginBottom: 16 }]}>{isAttendee ? 'My Albums' : 'Event Albums'}</Text>
      <FlatList
        data={albumsWithCreate}
        renderItem={renderAlbumItem}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.albumList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.softBackground,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingRight: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginLeft: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: AppColors.accentBlue,
    fontWeight: '600',
  },
  grid: {
    gap: 8,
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
  albumList: {
    gap: 20,
    paddingRight: 16,
  },
  albumCard: {
    width: 140,
    height: 140,
    backgroundColor: AppColors.white,
    padding: 12,
    borderRadius: 32, // Apple-style squircle-ish
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createAlbumCard: {
    borderWidth: 2,
    borderColor: AppColors.accentBlue,
    borderStyle: 'dashed',
    backgroundColor: AppColors.softBackground,
    shadowOpacity: 0,
    elevation: 0,
  },
  createIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E1F5FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  albumIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  albumTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: AppColors.textPrimary,
    marginBottom: 2,
    textAlign: 'center',
  },
  albumCount: {
    fontSize: 11,
    color: AppColors.textSecondary,
    textAlign: 'center',
  },
});
