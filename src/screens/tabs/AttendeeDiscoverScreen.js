import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, QrCode, Hash, Calendar, MapPin, ChevronRight, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../../constants/AppColors';

const demoEvents = [
  {
    id: '1',
    title: 'Design Conference 2025',
    date: 'Aug 12, 2025',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3',
    joined: false
  },
  {
    id: '2',
    title: 'Summer Music Festival',
    date: 'Jul 20, 2025',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1459749411177-046f52bb2595?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3',
    joined: true
  },
  {
    id: '3',
    title: 'Tech Meetup India',
    date: 'Sep 05, 2025',
    location: 'Bangalore, IN',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3',
    joined: false
  }
];

export default function AttendeeDiscoverScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = demoEvents.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <LinearGradient
      colors={[AppColors.softBlueBg, AppColors.softSandBg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headline}>Discover Events</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Search size={20} color={AppColors.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search events by name..."
              placeholderTextColor={AppColors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Quick Action Cards - Horizontal Scroll */}
          <View style={styles.actionsContainer}>
             {/* Join Action - Scan */}
            <TouchableOpacity 
              style={styles.primaryActionCard} 
              activeOpacity={0.9}
              onPress={() => navigation.navigate('JoinEventSelfie')}
            >
                <LinearGradient
                  colors={[AppColors.accentBlue, '#4FC3F7']}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <View style={styles.actionIconContainerPrimary}>
                    <QrCode size={28} color={AppColors.white} />
                  </View>
                  <View>
                    <Text style={styles.primaryActionText}>Scan to Join</Text>
                    <Text style={styles.primaryActionSubText}>QR Code</Text>
                  </View>
                </LinearGradient>
            </TouchableOpacity>

             {/* Enter Code Action */}
            <TouchableOpacity 
              style={styles.secondaryActionCard} 
              activeOpacity={0.8}
              onPress={() => navigation.navigate('JoinEventInput')}
            >
                <View style={[styles.actionIconContainerSecondary, { backgroundColor: AppColors.softBlueBg }]}>
                  <Hash size={24} color={AppColors.accentBlue} />
                </View>
                <View>
                  <Text style={styles.secondaryActionText}>Enter Code</Text>
                  <Text style={styles.secondaryActionSubText}>Manual Entry</Text>
                </View>
            </TouchableOpacity>
          </View>

          {/* Events List Section */}
          <View style={styles.section}>
             <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Featured Events</Text>
             </View>
            
            {filteredEvents.length > 0 ? (
              <View style={styles.eventsList}>
                {filteredEvents.map((event) => (
                  <TouchableOpacity key={event.id} style={styles.eventCard} activeOpacity={0.9}>
                    <Image source={{ uri: event.image }} style={styles.eventImage} />
                    <View style={styles.eventInfo}>
                      <Text style={styles.eventTitle}>{event.title}</Text>
                      <View style={styles.eventMetaRow}>
                        <Calendar size={14} color={AppColors.textSecondary} style={{ marginRight: 4 }} />
                        <Text style={styles.eventMetaText}>{event.date}</Text>
                        <View style={styles.dotSeparator} />
                        <MapPin size={14} color={AppColors.textSecondary} style={{ marginRight: 4 }} />
                        <Text style={styles.eventMetaText}>{event.location}</Text>
                      </View>
                      
                      <View style={styles.cardFooter}>
                         {event.joined ? (
                           <View style={styles.joinedBadge}>
                             <Text style={styles.joinedText}>Joined</Text>
                           </View>
                         ) : (
                           <TouchableOpacity style={styles.joinButtonSmall}>
                             <Text style={styles.joinButtonText}>Join Event</Text>
                             <ArrowRight size={14} color={AppColors.accentBlue} />
                           </TouchableOpacity>
                         )}
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              /* Empty State */
              <View style={styles.emptyStateContainer}>
                  <View style={[styles.emptyIconCircle, { backgroundColor: AppColors.softBlueBg }]}>
                      <Search size={32} color={AppColors.accentBlue} opacity={0.6} />
                  </View>
                  <Text style={styles.emptyStateText}>No events found matching "{searchQuery}".</Text>
                  <Text style={styles.emptyStateSubText}>Try searching for something else or join using a code.</Text>
              </View>
            )}
          </View>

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
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 16,
  },
  primaryActionCard: {
    flex: 1.36, // Slightly wider to balance visual weight
    height: 160,
    borderRadius: 24,
    shadowColor: AppColors.accentBlue,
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
    marginTop: 0,
  },
  primaryActionSubText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  secondaryActionCard: {
    flex: 1,
    height: 160, // Fixed height matching primary card
    backgroundColor: AppColors.white,
    borderRadius: 24,
    padding: 20,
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
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginTop: 0,
  },
  secondaryActionSubText: {
    fontSize: 13,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  eventsList: {
    gap: 16,
  },
  eventCard: {
    backgroundColor: AppColors.white,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  eventImage: {
    width: '100%',
    height: 150,
    backgroundColor: AppColors.softSandBg,
  },
  eventInfo: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 8,
  },
  eventMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  eventMetaText: {
    fontSize: 13,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  dotSeparator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: AppColors.textSecondary,
    marginHorizontal: 8,
    opacity: 0.5,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  joinButtonSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  joinButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: AppColors.accentBlue,
  },
  joinedBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  joinedText: {
    color: '#2E7D32',
    fontWeight: '600',
    fontSize: 12,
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
    marginTop: 8,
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
    fontSize: 16,
    color: AppColors.textPrimary,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyStateSubText: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
  },
});
