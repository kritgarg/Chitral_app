import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Animated, Dimensions, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { QrCode, Ticket, Upload, Camera, Plus, X } from 'lucide-react-native';
import { AppColors } from '../constants/AppColors';

const { height } = Dimensions.get('window');

export default function ActionSheetModal({ visible, onClose, mode, navigation }) {
  const slideAnim = React.useRef(new Animated.Value(height)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 65,
          friction: 11
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true
        })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 250,
          useNativeDriver: true
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true
        })
      ]).start();
    }
  }, [visible]);

  const isAttendee = mode === 'attendee';
  const themeColor = isAttendee ? AppColors.accentBlue : AppColors.accentRed;
  const gradientColors = isAttendee ? [AppColors.accentBlue, '#4FC3F7'] : [AppColors.accentRed, '#FF9E80'];
  
  const attendeeActions = [
    {
      title: 'Scan QR Code',
      icon: <QrCode size={24} color={AppColors.accentBlue} />,
      bg: AppColors.softBlueBg,
      textColor: AppColors.accentBlue,
      action: () => navigation.navigate('JoinEventSelfie')
    },
    {
      title: 'Enter Event Code',
      icon: <Ticket size={24} color={AppColors.accentRed} />,
      bg: AppColors.softSandBg,
      textColor: AppColors.textPrimary,
      action: () => navigation.navigate('JoinEventInput')
    }
  ];

  const organizerActions = [
    {
      title: 'Create New Event',
      icon: <Plus size={24} color={AppColors.accentGreen} />,
      bg: AppColors.softGreenBg,
      textColor: AppColors.textPrimary
    },
    {
      title: 'Upload Photos',
      icon: <Upload size={24} color={AppColors.accentRed} />,
      bg: AppColors.softRedBg,
      textColor: AppColors.accentRed
    }
  ];

  const actions = isAttendee ? attendeeActions : organizerActions;

  if (!visible) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlayContainer}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
          <Pressable style={styles.backdropPressable} onPress={onClose} />
        </Animated.View>

        <Animated.View 
          style={[
            styles.sheetContainer, 
            { transform: [{ translateY: slideAnim }] }
          ]}
        >
          <View style={styles.sheetHandle} />
          
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>
                {isAttendee ? 'Join an Event' : 'Create Event'}
              </Text>
              <Text style={styles.subtitle}>
                {isAttendee ? 'Choose how you want to join' : 'Start sharing moments'}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={20} color={AppColors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.actionsContainer}>
            {actions.map((action, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.actionCard, { backgroundColor: AppColors.white }]}
                activeOpacity={0.9}
                onPress={() => {
                  onClose();
                  if (action.action) action.action();
                }}
              >
                <View style={[styles.iconContainer, { backgroundColor: action.bg }]}>
                  {action.icon}
                </View>
                <Text style={[styles.actionText, { color: AppColors.textPrimary }]}>
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.helperText}>
            {isAttendee 
              ? "You'll upload a selfie after joining" 
              : "You can manage gallery settings later"}
          </Text>

          <View style={{ height: 40 }} /> 
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  backdropPressable: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: '#FAFAFA',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    minHeight: height * 0.45,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  closeButton: {
    padding: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
  },
  actionsContainer: {
    marginBottom: 24,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontSize: 18,
    fontWeight: '700',
  },
  helperText: {
    textAlign: 'center',
    color: AppColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
});
