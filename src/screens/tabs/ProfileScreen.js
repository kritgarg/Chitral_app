import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { AppColors } from '../../constants/AppColors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  User, 
  Settings, 
  HelpCircle, 
  ChevronRight, 
  Image as GalleryIcon, 
  Info, 
  Shield, 
  FileText,
  Loader
} from 'lucide-react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation, route }) => {
  // Use mode from params or default to Attendee
  const initialMode = route.params?.mode === 'organizer' ? 'Organizer' : 'Attendee';
  const [currentRole, setCurrentRole] = useState(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  
  // Sync state if params change (optional, but good for safety)
  React.useEffect(() => {
    if (route.params?.mode) {
      setCurrentRole(route.params.mode === 'organizer' ? 'Organizer' : 'Attendee');
    }
  }, [route.params?.mode]);

  // Mock User Data
  const user = {
    name: "Alex Johnson",
    email: "alex.j@example.com",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", // Random avatar
    role: currentRole 
  };
  const bottomSheetRef = useRef(null);

  // Bottom Sheet SnapPoints
  // Increased height to ensure buttons are fully visible above tab bar
  const snapPoints = ['50%'];

  const handleOpenModeSwitch = () => {
    bottomSheetRef.current?.expand();
  };

  const handleSwitchRole = () => {
    const isCurrentlyAttendee = currentRole === "Attendee";
    const targetStack = isCurrentlyAttendee ? "OrganizerTabs" : "AttendeeTabs";
    const targetRoleText = isCurrentlyAttendee ? "Organizer" : "Attendee";
    
    // Close bottom sheet
    bottomSheetRef.current?.close();
    
    // Show Loading
    setIsLoading(true);

    // Simulate loading delay for better UX
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to the other stack
      // We use getParent() to reset the Root Stack Navigator, not the Tab Navigator
      navigation.getParent()?.reset({
        index: 0,
        routes: [{ 
          name: targetStack,
          params: { screen: 'Home' } // Ensure we land on Home
        }],
      });
    }, 1500);
  };

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.3}
    />
  );

  // Color Palette specifically for Profile
  const colors = {
    primary: '#4ECDC4', // Soft Teal/Blue
    secondary: '#FF6B6B', // Soft Red
    softBlue: '#E0F7FA',
    softRed: '#FFEBEE', 
    text: '#2D3436',
    subtext: '#636E72',
    card: '#FFFFFF',
    bg: '#FAFAFA',
  };

  const isAttendee = currentRole === 'Attendee';
  const accentColor = isAttendee ? colors.primary : colors.secondary;
  const accentBg = isAttendee ? colors.softBlue : colors.softRed;

  const HeaderSection = () => (
    <View style={styles.headerContainer}>
      <View style={[styles.headerBackgroundCircle, { backgroundColor: accentBg }]} />
      <View style={styles.profileImageContainer}>
        <Image source={{ uri: user.avatar }} style={styles.profileImage} />
        <View style={[styles.roleBadge, { backgroundColor: accentColor }]}>
          <Text style={styles.roleBadgeText}>{currentRole}</Text>
        </View>
      </View>
      <Text style={styles.userName}>{user.name}</Text>
      <Text style={styles.userEmail}>{user.email}</Text>
    </View>
  );

  const QuickActionsSection = () => (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity 
          style={[styles.actionCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('Albums')}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#E0F2FE' }]}>
            <GalleryIcon size={28} color="#0EA5E9" />
          </View>
          <Text style={styles.actionCardTitle}>My Photos</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionCard, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate('MyDetails')}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#FCE7F3' }]}>
            <User size={28} color="#EC4899" />
          </View>
          <Text style={styles.actionCardTitle}>My Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const ModeSwitchSection = () => (
    <View style={styles.sectionContainer}>
      <View style={styles.switchModeCard}>
        <View style={styles.switchModeContent}>
          <Text style={styles.switchModeTitle}>Switch Mode</Text>
          <Text style={styles.switchModeSubtitle}>
            You’re using the app as an {currentRole}
          </Text>
        </View>
        <TouchableOpacity 
          style={[styles.switchActionButton, { backgroundColor: accentBg }]} 
          onPress={handleOpenModeSwitch}
        >
          <Text style={[styles.switchActionText, { color: accentColor }]}>
            Switch to {isAttendee ? 'Organizer' : 'Attendee'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const MenuOption = ({ icon: Icon, label, color = colors.text, onPress }) => (
    <TouchableOpacity style={styles.menuOption} onPress={onPress}>
      <View style={styles.menuOptionLeft}>
        <Icon size={22} color={colors.subtext} />
        <Text style={[styles.menuOptionText, { color }]}>{label}</Text>
      </View>
      <ChevronRight size={20} color={colors.subtext} opacity={0.5} />
    </TouchableOpacity>
  );

  const HelpSection = () => (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Help & Support</Text>
      <View style={styles.cardContainer}>
        <MenuOption icon={Info} label="How it Works" onPress={() => navigation.navigate('HowItWorks')} />
        <View style={styles.divider} />
        <MenuOption icon={HelpCircle} label="FAQs" onPress={() => navigation.navigate('FAQ')} />
        <View style={styles.divider} />
        <MenuOption icon={Settings} label="Contact Support" onPress={() => navigation.navigate('Contact')} />
      </View>
    </View>
  );

  const AppInfoSection = () => (
    <View style={[styles.sectionContainer, { marginBottom: 40 }]}>
      <View style={styles.cardContainer}>
        <MenuOption icon={Shield} label="Privacy Policy" onPress={() => navigation.navigate('Privacy')} />
        <View style={styles.divider} />
        <MenuOption icon={FileText} label="Terms of Use" onPress={() => navigation.navigate('Terms')} />
        <View style={styles.divider} />
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>App Version 1.0.0</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HeaderSection />
        <QuickActionsSection />
        <ModeSwitchSection />
        <HelpSection />
        <AppInfoSection />
      </ScrollView>

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.bottomSheetBackground}
      >
        <BottomSheetView style={styles.bottomSheetContent}>
          <Text style={styles.modalTitle}>Switch to {currentRole === 'Attendee' ? 'Organizer' : 'Attendee'}?</Text>
          <Text style={styles.modalSubtitle}>
            You can switch back to {currentRole} mode at any time. Your data is safe.
          </Text>
          
          <TouchableOpacity 
            style={[styles.modalButton, { backgroundColor: accentColor }]} 
            onPress={handleSwitchRole}
          >
            <Text style={styles.modalButtonText}>
              Switch to {currentRole === 'Attendee' ? 'Organizer' : 'Attendee'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.modalCancelButton} 
            onPress={() => bottomSheetRef.current?.close()}
          >
            <Text style={styles.modalCancelText}>Cancel</Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheet>

      {/* Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <Animated.View style={{ transform: [{ rotate: '45deg' }] }}>
              <Loader size={48} color={accentColor} />
            </Animated.View>
            <Text style={styles.loadingText}>Switching to {currentRole === 'Attendee' ? 'Organizer' : 'Attendee'}...</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background || '#F8FAFC', // Fallback to a soft gray/white
  },
  scrollContent: {
    paddingBottom: 80,
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 8,
    position: 'relative',
  },
  headerBackgroundCircle: {
    position: 'absolute',
    top: -100,
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width,
    opacity: 0.6,
    zIndex: -1,
  },
  profileImageContainer: {
    marginBottom: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFF',
  },
  roleBadge: {
    position: 'absolute',
    bottom: -8,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  roleBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800', // Playful bold
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  sectionContainer: {
    paddingHorizontal: 20,
    marginBottom: 4, // Tighter spacing
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 12,
    marginLeft: 4,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    padding: 16,
    borderRadius: 24, // Squircle-ish
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.textPrimary,
  },
  switchModeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 24,
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  switchModeContent: {
    flex: 1,
  },
  switchModeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  switchModeSubtitle: {
    fontSize: 12,
    color: AppColors.textSecondary,
    lineHeight: 16,
  },
  switchActionButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  switchActionText: {
    fontSize: 14,
    fontWeight: '700',
  },
  cardContainer: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuOptionText: {
    fontSize: 16,
    fontWeight: '500',
    color: AppColors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 52, // Indent to match text start
  },
  versionContainer: {
    padding: 16,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    color: AppColors.textSecondary,
    opacity: 0.6,
  },
  
  // Bottom Sheet Styles
  bottomSheetBackground: {
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  bottomSheetContent: {
    padding: 24,
    alignItems: 'center',
    paddingBottom: 40, // Extra padding at bottom
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  modalButton: {
    backgroundColor: AppColors.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  modalButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalCancelButton: {
    paddingVertical: 12,
  },
  modalCancelText: {
    color: AppColors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingContainer: {
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textPrimary,
    marginTop: 16,
  },
});

export default ProfileScreen;
