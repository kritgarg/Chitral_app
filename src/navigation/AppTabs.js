import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { AppColors } from '../constants/AppColors';

// Screen Imports
import AttendeeHomeScreen from '../screens/tabs/AttendeeHomeScreen';
import AttendeeDiscoverScreen from '../screens/tabs/AttendeeDiscoverScreen';
import OrganizerHomeScreen from '../screens/tabs/OrganizerHomeScreen';
import OrganizerDiscoverScreen from '../screens/tabs/OrganizerDiscoverScreen';
import AlbumsScreen from '../screens/tabs/AlbumsScreen';
import { CenterActionPlaceholder } from '../screens/tabs/TabScreens';
import ProfileScreen from '../screens/tabs/ProfileScreen';
import CustomTabBar from '../components/CustomTabBar';

const Tab = createBottomTabNavigator();

const commonScreenOptions = {
  headerShown: false,
};

export const AttendeeTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={commonScreenOptions}
      tabBar={(props) => <CustomTabBar {...props} mode="attendee" />}
    >
      <Tab.Screen name="Home" component={AttendeeHomeScreen} />
      <Tab.Screen name="Discover" component={AttendeeDiscoverScreen} />
      <Tab.Screen 
        name="CenterAction" 
        component={CenterActionPlaceholder}
        options={{ tabBarLabel: 'Join' }} 
      />
      <Tab.Screen 
        name="Albums" 
        component={AlbumsScreen} 
        initialParams={{ mode: 'attendee' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        initialParams={{ mode: 'attendee' }}
      />
    </Tab.Navigator>
  );
};

export const OrganizerTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={commonScreenOptions}
      tabBar={(props) => <CustomTabBar {...props} mode="organizer" />}
    >
      <Tab.Screen name="Home" component={OrganizerHomeScreen} />
      <Tab.Screen name="Discover" component={OrganizerDiscoverScreen} />
      <Tab.Screen 
        name="CenterAction" 
        component={CenterActionPlaceholder} 
        options={{ tabBarLabel: 'Create' }}
      />
      <Tab.Screen 
        name="Albums" 
        component={AlbumsScreen} 
        initialParams={{ mode: 'organizer' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        initialParams={{ mode: 'organizer' }}
      />
    </Tab.Navigator>
  );
};
