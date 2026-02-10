import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import { AttendeeTabs, OrganizerTabs } from './AppTabs';
import AllPhotosScreen from '../screens/AllPhotosScreen';

import { FAQScreen, HowItWorksScreen, TermsScreen, PrivacyScreen, ContactScreen } from '../screens/ProfileSubPages';
import MyDetailsScreen from '../screens/MyDetailsScreen';
import { 
  JoinEventInputScreen, 
  JoinEventSelfieScreen, 
  JoinEventLoadingScreen, 
  JoinEventSuccessScreen 
} from '../screens/JoinEventFlow';
import PricingScreen from '../screens/PricingScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="AttendeeTabs" component={AttendeeTabs} />
        <Stack.Screen name="OrganizerTabs" component={OrganizerTabs} />
        <Stack.Screen name="AllPhotos" component={AllPhotosScreen} />
        <Stack.Screen name="FAQ" component={FAQScreen} />
        <Stack.Screen name="HowItWorks" component={HowItWorksScreen} />
        <Stack.Screen name="Terms" component={TermsScreen} />
        <Stack.Screen name="Privacy" component={PrivacyScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
        <Stack.Screen name="MyDetails" component={MyDetailsScreen} />
        
        {/* Join Event Flow */}
        <Stack.Screen name="JoinEventInput" component={JoinEventInputScreen} />
        <Stack.Screen name="JoinEventSelfie" component={JoinEventSelfieScreen} />
        <Stack.Screen name="JoinEventLoading" component={JoinEventLoadingScreen} />
        <Stack.Screen name="JoinEventSuccess" component={JoinEventSuccessScreen} />
        
        {/* Pricing */}
        <Stack.Screen name="Pricing" component={PricingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
