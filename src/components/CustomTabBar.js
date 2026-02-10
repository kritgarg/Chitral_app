import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Home, Search, Plus, Images, User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../constants/AppColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ActionSheetModal from './ActionSheetModal';

export default function CustomTabBar({ state, descriptors, navigation, mode }) {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);
  
  // Decide active/accent colors based on mode
  const activeColor = mode === 'attendee' ? AppColors.accentBlue : AppColors.accentRed;
  const gradientColors = mode === 'attendee' 
    ? [AppColors.accentBlue, '#4FC3F7'] 
    : [AppColors.accentRed, '#FF9E80'];

  return (
    <>
      <View style={[styles.container, { paddingBottom: insets.bottom + 8 }]}>
        <View style={styles.tabContainer}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            
            const onPress = () => {
              if (route.name === 'CenterAction') {
                setModalVisible(true);
                return;
              }

              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            // Icon Logic
            const getIcon = (color) => {
              switch (route.name) {
                case 'Home': return <Home size={24} color={color} />;
                case 'Discover': return <Search size={24} color={color} />;
                case 'Albums': return <Images size={24} color={color} />;
                case 'Profile': return <User size={24} color={color} />;
                default: return <Home size={24} color={color} />;
              }
            };

            // Center Button Logic
            if (route.name === 'CenterAction') {
              return (
                <TouchableOpacity
                  key={index}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  activeOpacity={0.9}
                  style={styles.centerButtonContainer}
                >
                  <LinearGradient
                    colors={gradientColors}
                    style={styles.centerGradient}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                  >
                    <Plus size={32} color={AppColors.white} strokeWidth={3} />
                  </LinearGradient>
                </TouchableOpacity>
              );
            }

            // Standard Tab Item
            const iconColor = isFocused ? activeColor : AppColors.tabBarInactive;
            
            return (
              <TouchableOpacity
                key={index}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                testID={options.tabBarTestID}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabItem}
              >
                {getIcon(iconColor)}
                {isFocused && <View style={[styles.activeDot, { backgroundColor: activeColor }]} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      
      <ActionSheetModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
        mode={mode} 
        navigation={navigation}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: AppColors.tabBarBackground,
    marginHorizontal: 16,
    borderRadius: 32, 
    height: 72,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
  centerButtonContainer: {
    top: -24,
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  centerGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: AppColors.softBackground,
  },
});
