import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { AppColors } from '../../../constants/AppColors';
import { Video, PlayCircle } from 'lucide-react-native';

const mockVideos = Array.from({ length: 6 }, (_, i) => ({ 
  id: i, 
  title: `Video ${i + 1}`,
  duration: '2:30',
  thumbnail: `https://picsum.photos/300/200?random=${i}` 
}));

export default function VideosTab({ mode }) {
  const isAttendee = mode === 'attendee';

  const renderVideoItem = ({ item }) => (
    <TouchableOpacity style={styles.videoCard} activeOpacity={0.9}>
      <View style={[styles.thumbnailContainer, { backgroundColor: AppColors.border }]}>
        <View style={styles.playIconContainer}>
          <PlayCircle size={32} color={AppColors.white} fill="rgba(0,0,0,0.5)" />
        </View>
        <Text style={styles.durationLabel}>{item.duration}</Text>
      </View>
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        <Text style={styles.videoSubtitle}>Captured at Event</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{isAttendee ? 'My Videos' : 'Event Videos'}</Text>
      
      {mockVideos.length > 0 ? (
        <FlatList
          data={mockVideos}
          renderItem={renderVideoItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Video size={48} color={AppColors.textSecondary} opacity={0.5} />
          <Text style={styles.emptyText}>No videos yet 🎥</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.softBackground,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 16,
    marginLeft: 4,
  },
  listContent: {
    paddingBottom: 24,
  },
  videoCard: {
    marginBottom: 20,
    backgroundColor: AppColors.white,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  thumbnailContainer: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0E0E0',
  },
  playIconContainer: {
    position: 'absolute',
    alignSelf: 'center',
  },
  durationLabel: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: AppColors.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '600',
    overflow: 'hidden',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  videoSubtitle: {
    fontSize: 13,
    color: AppColors.textSecondary,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 48,
  },
  emptyText: {
    fontSize: 16,
    color: AppColors.textSecondary,
    marginTop: 16,
    fontWeight: '500',
  },
});
