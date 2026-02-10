import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '../../constants/AppColors';
import PhotosTab from './albums/PhotosTab';
import VideosTab from './albums/VideosTab';

const Tab = createMaterialTopTabNavigator();

export default function AlbumsScreen({ route }) {
  const mode = route.params?.mode || 'attendee';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Albums</Text>
        <Text style={styles.subtitle}>Your moments, organized</Text>
      </View>

      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { 
            backgroundColor: AppColors.softBackground,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: AppColors.border,
            marginHorizontal: 16,
          },
          tabBarLabelStyle: {
            textTransform: 'none',
            fontSize: 15,
            fontWeight: '600',
          },
          tabBarIndicatorStyle: {
            backgroundColor: mode === 'attendee' ? AppColors.accentBlue : AppColors.accentRed,
            height: 3,
            borderRadius: 3,
            width: 60, // approximate width
            left: '15%', // center it roughly, better to use flexible tab bar logic but this is simple UI
          },
          tabBarActiveTintColor: AppColors.textPrimary,
          tabBarInactiveTintColor: AppColors.textSecondary,
          tabBarPressColor: 'transparent',
        }}
      >
        <Tab.Screen 
          name="Photos" 
          children={() => <PhotosTab mode={mode} />} 
        />
        <Tab.Screen 
          name="Videos" 
          children={() => <VideosTab mode={mode} />} 
        />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.softBackground,
    paddingTop: 60, // Status bar spacing
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: AppColors.textPrimary,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
});
