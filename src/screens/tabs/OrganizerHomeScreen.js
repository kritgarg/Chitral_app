import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, PlusCircle, Images, Upload, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../../constants/AppColors';

export default function OrganizerHomeScreen() {
  return (
    <LinearGradient
      colors={[AppColors.softRedBg, AppColors.softSandBg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Welcome Section */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Organizer Dashboard</Text>
          <Text style={styles.headline}>Create events. Share moments 🎉</Text>
        </View>

        {/* Primary Action Card - Big Button */}
        <TouchableOpacity style={styles.primaryAction} activeOpacity={0.9}>
          <LinearGradient
            colors={[AppColors.accentRed, '#FF9E80']}
            style={styles.actionGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.actionContent}>
              <View style={styles.actionIconContainer}>
                <PlusCircle size={32} color={AppColors.white} />
              </View>
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Create Event</Text>
                <Text style={styles.actionSubtitle}>Start a new photo album</Text>
              </View>
              <ChevronRight size={24} color={AppColors.white} style={{ opacity: 0.8 }} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Secondary Cards Section */}
        <View style={styles.gridContainer}>
          {/* My Events Card */}
          <TouchableOpacity style={styles.gridCard} activeOpacity={0.9}>
            <View style={[styles.iconCircle, { backgroundColor: AppColors.softRedBg }]}>
              <Calendar size={24} color={AppColors.accentRed} />
            </View>
            <Text style={styles.cardTitle}>My Events</Text>
            <Text style={styles.cardCount}>5 Active</Text>
          </TouchableOpacity>

          {/* Upload Photos Card */}
          <TouchableOpacity style={styles.gridCard} activeOpacity={0.9}>
            <View style={[styles.iconCircle, { backgroundColor: AppColors.softSandBg }]}>
              <Upload size={24} color={AppColors.textSecondary} /> 
            </View>
            <Text style={styles.cardTitle}>Upload Photos</Text>
            <Text style={styles.cardCount}>Bulk Upload</Text>
          </TouchableOpacity>
        </View>

        {/* Illustration Placeholder */}
        <View style={styles.illustrationContainer}>
          {/* Imagine an event illustration here */}
        </View>

      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    marginBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: AppColors.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
    marginLeft: 4,
  },
  headline: {
    fontSize: 28,
    fontWeight: '800',
    color: AppColors.textPrimary,
    letterSpacing: -0.5,
  },
  primaryAction: {
    marginBottom: 24,
    borderRadius: 24,
    shadowColor: AppColors.accentRed,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  actionGradient: {
    padding: 24,
    borderRadius: 24,
    height: 120,
    justifyContent: 'center',
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.white,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridCard: {
    flex: 0.48,
    backgroundColor: AppColors.white,
    padding: 20,
    borderRadius: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 4,
    height: 140,
    justifyContent: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  cardCount: {
    fontSize: 13,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  illustrationContainer: {
    flex: 1,
  },
});
