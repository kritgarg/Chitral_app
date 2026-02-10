import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Mail, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../constants/AppColors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(true);

  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(text) || text === '');
  };

  const handleLogin = () => {
    if (email && isValidEmail) {
      navigation.replace('RoleSelection');
    } else {
        // Simple inline validation - could be more sophisticated
        setIsValidEmail(false);
    }
  };

  return (
    <LinearGradient
      colors={[AppColors.softBlueBg, AppColors.softSandBg]} // Updated background
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Camera size={48} color={AppColors.accentBlue} strokeWidth={2.5} />
            </View>
            <Text style={styles.headline}>Find your event photos ✨</Text>
            <Text style={styles.subhead}>The easiest way to discover and share memories.</Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <View style={[styles.inputWrapper, !isValidEmail && styles.inputError]}>
                <Mail size={20} color={AppColors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={AppColors.textSecondary}
                  value={email}
                  onChangeText={validateEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {!isValidEmail && <Text style={styles.errorText}>Please enter a valid email address.</Text>}
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={handleLogin} activeOpacity={0.8}>
              <LinearGradient
                colors={[AppColors.accentBlue, '#4FC3F7']}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.primaryButtonText}>Continue with Email</Text>
                <ArrowRight size={20} color={AppColors.white} />
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.replace('RoleSelection')} activeOpacity={0.8}>
               {/* Placeholder for Google Icon */}
              <Text style={styles.secondaryButtonText}>Continue with Google</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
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
    flex: 1,
    padding: 32,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoContainer: {
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  headline: {
    fontSize: 32,
    fontWeight: '800',
    color: AppColors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: -0.8,
  },
  subhead: {
    fontSize: 17,
    color: AppColors.textSecondary,
    textAlign: 'center',
    maxWidth: '85%',
    lineHeight: 24,
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 64,
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  inputError: {
    borderColor: AppColors.primaryRed,
    borderWidth: 1.5,
  },
  inputIcon: {
    marginRight: 16,
    opacity: 0.8,
  },
  input: {
    flex: 1,
    fontSize: 17,
    color: AppColors.textPrimary,
    height: '100%',
    fontWeight: '500',
  },
  errorText: {
    color: AppColors.primaryRed,
    fontSize: 13,
    marginTop: 6,
    marginLeft: 8,
    fontWeight: '500',
  },
  primaryButton: {
    borderRadius: 20,
    marginBottom: 32,
    shadowColor: AppColors.accentBlue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    borderRadius: 20,
  },
  primaryButtonText: {
    color: AppColors.white,
    fontSize: 17,
    fontWeight: '700',
    marginRight: 12,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  orText: {
    marginHorizontal: 16,
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.6,
  },
  secondaryButton: {
    backgroundColor: AppColors.white,
    borderRadius: 20,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  secondaryButtonText: {
    color: AppColors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
