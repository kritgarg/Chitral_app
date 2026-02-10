import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Plus, Upload, Lightbulb, Settings, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../../constants/AppColors';

export default function OrganizerDiscoverScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <LinearGradient
      colors={[AppColors.softRedBg, AppColors.softSandBg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headline}>Events & More</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Search size={20} color={AppColors.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search events by name or date"
              placeholderTextColor={AppColors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Quick Action Cards - Horizontal Scroll */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll} contentContainerStyle={styles.actionsContainer}>
             {/* Create Action */}
            <TouchableOpacity style={styles.primaryActionCard} activeOpacity={0.9}>
                <LinearGradient
                  colors={[AppColors.accentRed, '#FF9E80']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <View style={styles.actionIconContainerPrimary}>
                    <Plus size={28} color={AppColors.white} />
                  </View>
                  <Text style={styles.primaryActionText}>Create New Event</Text>
                </LinearGradient>
            </TouchableOpacity>

             {/* Upload Action */}
            <TouchableOpacity style={styles.secondaryActionCard} activeOpacity={0.8}>
                <View style={[styles.actionIconContainerSecondary, { backgroundColor: AppColors.softRedBg }]}>
                  <Upload size={24} color={AppColors.accentRed} />
                </View>
                <Text style={styles.secondaryActionText}>Upload Photos</Text>
            </TouchableOpacity>

            {/* Gallery Settings Action */}
             <TouchableOpacity style={styles.secondaryActionCard} activeOpacity={0.8}>
                <View style={[styles.actionIconContainerSecondary, { backgroundColor: AppColors.softSandBg }]}>
                  <Settings size={24} color={AppColors.textSecondary} />
                </View>
                <Text style={styles.secondaryActionText}>Gallery Settings</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* My Events List Section */}
          <View style={styles.section}>
             <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>My Events</Text>
                <TouchableOpacity>
                    <Text style={styles.sectionLink}>View All</Text>
                </TouchableOpacity>
             </View>
            
            {/* Empty State */}
            <View style={styles.emptyStateContainer}>
                <View style={[styles.emptyIconCircle, { backgroundColor: AppColors.softRedBg }]}>
                    <Plus size={32} color={AppColors.accentRed} opacity={0.6} />
                </View>
                <Text style={styles.emptyStateText}>No events yet. Create your first one 🎉</Text>
            </View>
          </View>

           {/* Insights / Tips Card */}
           <TouchableOpacity style={styles.tipsCard} activeOpacity={0.9}>
             <LinearGradient
                colors={[AppColors.white, '#FFF']} // Solid white but prepared for gradient
                style={styles.tipsGradient}
             >
                <View style={styles.tipsIconContainer}>
                    <Lightbulb size={24} color="#FFCA28" fill="#FFCA28" />
                </View>
                <View style={styles.tipsTextContainer}>
                    <Text style={styles.tipsTitle}>Quick Tip</Text>
                    <Text style={styles.tipsSubtitle}>Use good lighting for better AI matching!</Text>
                </View>
                <ChevronRight size={20} color={AppColors.textSecondary} />
             </LinearGradient>
          </TouchableOpacity>

          {/* Bottom Padding */}
          <View style={{ height: 100 }} />

        </ScrollView>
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
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    marginBottom: 24,
  },
  headline: {
    fontSize: 28,
    fontWeight: '800',
    color: AppColors.textPrimary,
    letterSpacing: -0.5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    height: 56,
    borderRadius: 28,
    paddingHorizontal: 20,
    marginBottom: 32,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: AppColors.textPrimary,
    height: '100%',
  },
  actionsScroll: {
    marginBottom: 32,
    marginHorizontal: -24,
  },
  actionsContainer: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryActionCard: {
    width: 160,
    height: 140,
    borderRadius: 24,
    marginRight: 16,
    shadowColor: AppColors.accentRed,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  actionGradient: {
    flex: 1,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-between',
  },
  actionIconContainerPrimary: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryActionText: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.white,
    lineHeight: 24,
  },
  secondaryActionCard: {
    width: 120,
    height: 140,
    backgroundColor: AppColors.white,
    borderRadius: 24,
    marginRight: 16,
    padding: 16,
    justifyContent: 'space-between',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  actionIconContainerSecondary: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryActionText: {
    fontSize: 15, // slightly smaller to fit
    fontWeight: '600',
    color: AppColors.textPrimary,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20, // Bold subsection header
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  sectionLink: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.accentRed,
  },
  emptyStateContainer: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: AppColors.white,
    borderStyle: 'dashed',
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 15,
    color: AppColors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  tipsCard: {
    borderRadius: 24,
    marginBottom: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  tipsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 24,
    backgroundColor: AppColors.white,
  },
  tipsIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#FFF8E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipsTextContainer: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 2,
  },
  tipsSubtitle: {
    fontSize: 13,
    color: AppColors.textSecondary,
  },
});
