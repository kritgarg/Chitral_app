import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, QrCode, Images, Clock, ChevronRight, Bell, Zap } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../../constants/AppColors';

const { width } = Dimensions.get('window');

const mockMemories = [
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3',
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3',
  'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1974&ixlib=rb-4.0.3',
];

export default function AttendeeHomeScreen({ navigation }) {
  return (
    <LinearGradient
      colors={[AppColors.softBlueBg, AppColors.softSandBg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* Header Row */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.greeting}>Welcome Back!</Text>
              <Text style={styles.logoText}>CHITRAL AI</Text>
            </View>
            <TouchableOpacity style={styles.notificationBtn}>
              <Bell size={24} color={AppColors.textPrimary} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>

          {/* Primary Action Card - Big Button */}
          <TouchableOpacity 
            style={styles.primaryAction} 
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Discover')}
          >
            <LinearGradient
              colors={[AppColors.accentBlue, '#4FC3F7']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.actionContent}>
                <View style={styles.actionIconContainer}>
                  <QrCode size={32} color={AppColors.white} />
                </View>
                <View style={styles.actionTextContainer}>
                  <Text style={styles.actionTitle}>Join an Event</Text>
                  <Text style={styles.actionSubtitle}>Scan QR code or enter ID</Text>
                </View>
                <ChevronRight size={24} color={AppColors.white} style={{ opacity: 0.8 }} />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Secondary Cards Section */}
          <View style={styles.gridContainer}>
            {/* My Photos Card */}
            <TouchableOpacity 
              style={styles.gridCard} 
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Albums')}
            >
              <View style={[styles.iconCircle, { backgroundColor: AppColors.softBlueBg }]}>
                <Images size={24} color={AppColors.accentBlue} />
              </View>
              <Text style={styles.cardTitle}>My Photos</Text>
              <Text style={styles.cardCount}>124 Photos</Text>
            </TouchableOpacity>

            {/* Recent Events Card */}
            <TouchableOpacity 
              style={styles.gridCard} 
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Discover')} 
            >
              <View style={[styles.iconCircle, { backgroundColor: AppColors.softSandBg }]}>
                <Clock size={24} color={AppColors.textSecondary} /> 
              </View>
              <Text style={styles.cardTitle}>Recent Events</Text>
              <Text style={styles.cardCount}>3 Events</Text>
            </TouchableOpacity>
          </View>

          {/* Memories / Filling Space Section */}
          <View style={styles.memoriesSection}>
            <View style={styles.sectionHeader}>
               <Text style={styles.sectionTitle}>Your Memories</Text>
               <TouchableOpacity><Text style={styles.seeAllText}>See All</Text></TouchableOpacity>
            </View>
            
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.memoriesScroll}>
               {mockMemories.map((uri, index) => (
                 <View key={index} style={styles.memoryCard}>
                    <Image source={{ uri }} style={styles.memoryImage} />
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.6)']}
                      style={styles.memoryOverlay}
                    >
                       <Text style={styles.memoryDate}>Oct {12 + index}, 2025</Text>
                    </LinearGradient>
                 </View>
               ))}
               <TouchableOpacity style={styles.addMemoryCard}>
                  <Zap size={24} color={AppColors.accentBlue} />
                  <Text style={styles.addMemoryText}>Curate AI</Text>
               </TouchableOpacity>
            </ScrollView>
          </View>

          {/* Decorative Bottom Area */}
          <View style={styles.promoContainer}>
             <LinearGradient
                colors={['#FFF', '#F0F4F8']}
                style={styles.promoGradient}
             >
                <View style={styles.promoContent}>
                   <Text style={styles.promoTitle}>Upgrade to Pro</Text>
                   <Text style={styles.promoSubtitle}>Get unlimited HD downloads and face recognition priority.</Text>
                </View>
                <TouchableOpacity style={styles.promoButton} onPress={() => navigation.navigate('Pricing')}>
                   <Text style={styles.promoButtonText}>Upgrade</Text>
                </TouchableOpacity>
             </LinearGradient>
          </View>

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
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  greeting: {
    fontSize: 14,
    color: AppColors.textSecondary,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '900', // Heavy bold for logo
    color: AppColors.accentBlue,
    letterSpacing: -1,
  },
  notificationBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: AppColors.accentRed,
    borderWidth: 1.5,
    borderColor: AppColors.white,
  },
  primaryAction: {
    marginBottom: 24,
    borderRadius: 24,
    shadowColor: AppColors.accentBlue,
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
    marginBottom: 32,
  },
  gridCard: {
    flex: 0.48, 
    backgroundColor: AppColors.white,
    padding: 20,
    borderRadius: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08, 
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
  memoriesSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.accentBlue,
  },
  memoriesScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  memoryCard: {
    width: 140,
    height: 180,
    borderRadius: 20,
    marginRight: 16,
    overflow: 'hidden',
    backgroundColor: AppColors.white,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  memoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  memoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingTop: 24,
  },
  memoryDate: {
    color: AppColors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  addMemoryCard: {
    width: 140,
    height: 180,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: AppColors.white,
    borderStyle: 'dashed',
    marginRight: 24,
  },
  addMemoryText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.textSecondary,
  },
  promoContainer: {
    marginTop: 8,
    borderRadius: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  promoGradient: {
    padding: 20,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoContent: {
    flex: 1,
    paddingRight: 16,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 12,
    color: AppColors.textSecondary,
    lineHeight: 16,
  },
  promoButton: {
    backgroundColor: AppColors.textPrimary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },
  promoButtonText: {
    color: AppColors.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
