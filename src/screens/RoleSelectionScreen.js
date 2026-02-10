import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, User, Calendar, ChevronRight } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppColors } from '../constants/AppColors';

export default function RoleSelectionScreen({ navigation }) {
  const selectRole = async (role) => {
    try {
      await AsyncStorage.setItem('@user_role', role);
      if (role === 'attendee') {
        navigation.replace('AttendeeTabs');
      } else {
        navigation.replace('OrganizerTabs');
      }
    } catch (e) {
      console.error('Failed to save role', e);
    }
  };

  return (
    <LinearGradient
      colors={[AppColors.softBackground, AppColors.softSandBg]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Text style={styles.title}>How will you use Chitral?</Text>
          <Text style={styles.subtitle}>Choose your experience. You can switch later.</Text>
          
          <TouchableOpacity 
            style={styles.cardContainer} 
            onPress={() => selectRole('attendee')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[AppColors.accentBlue, '#4FC3F7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.card}
            >
              <View style={styles.iconContainer}>
                <User size={36} color={AppColors.accentBlue} fill={AppColors.white} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>Attendee</Text>
                <Text style={styles.cardDescription}>I’m here to find my photos</Text>
              </View>
              <ChevronRight size={24} color={AppColors.white} style={{ opacity: 0.8 }} />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cardContainer} 
            onPress={() => selectRole('organizer')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[AppColors.accentRed, '#FF9E80']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.card}
            >
              <View style={styles.iconContainer}>
                <Calendar size={36} color={AppColors.accentRed} fill={AppColors.textSecondary} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>Organizer</Text>
                <Text style={styles.cardDescription}>I want to create & manage events</Text>
              </View>
              <ChevronRight size={24} color={AppColors.white} style={{ opacity: 0.8 }} />
            </LinearGradient>
          </TouchableOpacity>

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
  },
  content: {
    padding: 24,
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: AppColors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 22,
  },
  cardContainer: {
    marginBottom: 24,
    borderRadius: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2, // Increased shadow for float effect
    shadowRadius: 16,
    elevation: 8,
  },
  card: {
    padding: 28,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    height: 140, // Taller cards
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 22, // Squircle
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: AppColors.white,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.95)',
    lineHeight: 20,
    fontWeight: '500',
  },
});
