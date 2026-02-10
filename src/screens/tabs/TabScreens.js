import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors } from '../../constants/AppColors';

// Customizable Placeholder Component
const PlaceholderScreen = ({ title }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>Coming Soon</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.softBackground,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: AppColors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
  },
});

export const FindScreen = () => <PlaceholderScreen title="Find Events" />;
export const HelpScreen = () => <PlaceholderScreen title="Help & Support" />;
export const ProfileScreen = () => <PlaceholderScreen title="User Profile" />;
export const CenterActionPlaceholder = () => <PlaceholderScreen title="Quick Action" />;
