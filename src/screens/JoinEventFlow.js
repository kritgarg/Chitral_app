import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Camera, Check, User } from 'lucide-react-native';
import { AppColors } from '../constants/AppColors';
import { LinearGradient } from 'expo-linear-gradient';

// --- Screen 1: Enter Event Code ---
export const JoinEventInputScreen = ({ navigation }) => {
  const [code, setCode] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={28} color={AppColors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
           {/* Illustration Placeholder */}
           <View style={[styles.circlePlaceholder, { backgroundColor: '#E0F7FA' }]}>
              <Text style={{ fontSize: 40 }}>🎟️</Text>
           </View>
        </View>

        <Text style={styles.title}>Enter Event Code</Text>
        <Text style={styles.subtitle}>Get access to your event photos</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="e.g. FEST2026"
            placeholderTextColor={AppColors.textSecondary}
            value={code}
            onChangeText={(text) => setCode(text.toUpperCase())}
            autoFocus
            maxLength={10}
            textAlign="center"
          />
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, !code && styles.disabledButton]}
          disabled={!code}
          onPress={() => navigation.navigate('JoinEventSelfie')}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- Screen 2: Upload Selfie (Dummy) ---
export const JoinEventSelfieScreen = ({ navigation }) => {
  const [isUploaded, setIsUploaded] = useState(false);
  const [showTick, setShowTick] = useState(false);

  const handleUpload = () => {
    // Simulate upload delay
    setTimeout(() => {
      setIsUploaded(true);
      setShowTick(true);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ChevronLeft size={28} color={AppColors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Upload a Selfie</Text>
        <Text style={styles.subtitle}>We’ll use this to find your photos naturally</Text>

        <TouchableOpacity 
            style={styles.selfieContainer} 
            onPress={handleUpload}
            activeOpacity={0.8}
            disabled={isUploaded}
        >
          {showTick ? (
             <LinearGradient colors={['#4CAF50', '#81C784']} style={styles.selfieCircle}>
                <Check size={64} color="#FFF" strokeWidth={3} />
             </LinearGradient>
          ) : (
             <View style={[styles.selfieCircle, { backgroundColor: '#E0F7FA' }]}>
               <Camera size={48} color={AppColors.accentBlue || '#4FC3F7'} />
               <View style={styles.plusBadge}>
                   <Text style={{color:'#FFF', fontWeight:'bold', fontSize:16}}>+</Text>
               </View>
             </View>
          )}
          
          <Text style={styles.uploadText}>
             {isUploaded ? "Selfie Uploaded ✓" : "Tap to Upload Selfie"}
          </Text>
        </TouchableOpacity>

        <View style={{ flex: 1 }} />

        <TouchableOpacity
          style={[styles.primaryButton, !isUploaded && styles.disabledButton]}
          disabled={!isUploaded}
          onPress={() => navigation.navigate('JoinEventLoading')}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- Screen 3: Loading Screen ---
export const JoinEventLoadingScreen = ({ navigation }) => {
  const spinValue = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Spin Animation
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Auto navigate after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('JoinEventSuccess');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
      <View style={styles.loaderContainer}>
         {/* Animated Spinner Icon or Image */}
         <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <View style={styles.spinnerCircle}>
                <View style={styles.spinnerDot} />
            </View>
         </Animated.View>
         
         {/* Center Illustration */}
         <View style={styles.centerLoaderIcon}>
             <Text style={{ fontSize: 32 }}>✨</Text>
         </View>
      </View>
      
      <Text style={[styles.title, { marginTop: 40 }]}>Loading your photos…</Text>
      <Text style={styles.subtitle}>This won’t take long</Text>
    </SafeAreaView>
  );
};

// --- Screen 4: Event Photos Loaded (Success) ---
export const JoinEventSuccessScreen = ({ navigation }) => {
    // Mock Photos
    const photos = [1,2,3,4,5,6]; // Just placeholders

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                 <TouchableOpacity onPress={() => navigation.navigate('AttendeeTabs', { screen: 'Home' })} style={styles.backButton}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: AppColors.textSecondary }}>Done</Text>
                </TouchableOpacity>
            </View>
            
            <View style={[styles.content, { alignItems: 'flex-start' }]}>
                <Text style={styles.title}>Your Photos Are Ready ✨</Text>
                <Text style={[styles.subtitle, { textAlign: 'left', marginBottom: 24 }]}>
                    We found 6 photos matching your selfie!
                </Text>

                <View style={styles.photoGrid}>
                    {photos.map((item, index) => (
                        <View key={index} style={styles.photoCard}>
                            <View style={[styles.photoPlaceholder, { backgroundColor: index % 2 === 0 ? '#E1F5FE' : '#F3E5F5' }]} />
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    style={[styles.primaryButton, { marginTop: 'auto' }]}
                    onPress={() => navigation.navigate('AllPhotos')}
                >
                  <Text style={styles.primaryButtonText}>View All Photos</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'flex-start',
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  illustrationContainer: {
    marginBottom: 32,
    marginTop: 20,
  },
  circlePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: AppColors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 40,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    padding: 24,
    fontSize: 24,
    fontWeight: '700',
    color: AppColors.textPrimary,
    letterSpacing: 2,
    borderWidth: 2,
    borderColor: '#F0F0F0',
    textAlign: 'center',
  },
  primaryButton: {
    width: '100%',
    backgroundColor: AppColors.accentBlue || '#4FC3F7',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: AppColors.accentBlue || '#4FC3F7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  disabledButton: {
    backgroundColor: '#E0E0E0',
    shadowOpacity: 0,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  selfieContainer: {
      alignItems: 'center',
      marginTop: 20,
  },
  selfieCircle: {
      width: 200,
      height: 200,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 24,
      position: 'relative',
  },
  plusBadge: {
      position: 'absolute',
      bottom: 10,
      right: 30,
      backgroundColor: AppColors.accentBlue || '#4FC3F7',
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#FFF',
  },
  uploadText: {
      fontSize: 18,
      fontWeight: '600',
      color: AppColors.textPrimary,
  },
  loaderContainer: {
      width: 120,
      height: 120,
      justifyContent: 'center',
      alignItems: 'center',
  },
  spinnerCircle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 4,
      borderColor: '#E0E0E0',
      borderTopColor: AppColors.accentBlue || '#4FC3F7',
  },
  centerLoaderIcon: {
      position: 'absolute',
  },
  photoGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16,
      width: '100%',
  },
  photoCard: {
      width: '47%',
      aspectRatio: 1,
      borderRadius: 16,
      overflow: 'hidden',
  },
  photoPlaceholder: {
      flex: 1,
      borderRadius: 16,
  }
});
