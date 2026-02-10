import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppColors } from '../constants/AppColors';
import { ChevronLeft } from 'lucide-react-native';

const PageHeader = ({ title, navigation }) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
      <ChevronLeft size={24} color={AppColors.textPrimary} />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>{title}</Text>
    <View style={styles.placeholder} />
  </View>
);

const InfoPage = ({ title, children, navigation }) => (
  <SafeAreaView style={styles.container} edges={['top']}>
    <PageHeader title={title} navigation={navigation} />
    <ScrollView contentContainerStyle={styles.content}>
      {children}
    </ScrollView>
  </SafeAreaView>
);

export const FAQScreen = ({ navigation }) => (
  <InfoPage title="FAQs" navigation={navigation}>
    <View style={styles.section}>
      <Text style={styles.question}>How do I join an event?</Text>
      <Text style={styles.answer}>
        Simply go to the Discover tab or Home screen and enter the unique event code provided by the organizer. You can also scan a QR code if available.
      </Text>
    </View>
    <View style={styles.section}>
      <Text style={styles.question}>Can I download usage rights?</Text>
      <Text style={styles.answer}>
        Yes! All photos you upload or are tagged in can be downloaded in high resolution. Usage rights depend on the event organizer's settings.
      </Text>
    </View>
    <View style={styles.section}>
      <Text style={styles.question}>is my data safe?</Text>
      <Text style={styles.answer}>
        Absolutely. We prioritize your privacy and only share photos with the event organizer and other attendees as per the event's privacy settings.
      </Text>
    </View>
  </InfoPage>
);

export const HowItWorksScreen = ({ navigation }) => (
  <InfoPage title="How it Works" navigation={navigation}>
    <View style={styles.stepContainer}>
      <View style={styles.stepNumber}><Text style={styles.stepText}>1</Text></View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Join or Create</Text>
        <Text style={styles.stepDesc}>Attendees join with a code. Organizers create events in minutes.</Text>
      </View>
    </View>
    <View style={styles.stepContainer}>
      <View style={styles.stepNumber}><Text style={styles.stepText}>2</Text></View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Snap & Upload</Text>
        <Text style={styles.stepDesc}>Take photos directly in the app or upload from your gallery. AI automatically tags relevant people.</Text>
      </View>
    </View>
    <View style={styles.stepContainer}>
      <View style={styles.stepNumber}><Text style={styles.stepText}>3</Text></View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Discover Memories</Text>
        <Text style={styles.stepDesc}>Browse the collaborative album and relive the best moments instantly.</Text>
      </View>
    </View>
  </InfoPage>
);

export const TermsScreen = ({ navigation }) => (
  <InfoPage title="Terms of Use" navigation={navigation}>
    <Text style={styles.legalText}>
      Last updated: October 2023{'\n\n'}
      1. Acceptance of Terms{'\n'}
      By accessing and using this application, you accept and agree to be bound by the terms and provision of this agreement.{'\n\n'}
      2. Use License{'\n'}
      Permission is granted to temporarily download one copy of the materials (information or software) on Chitral's application for personal, non-commercial transitory viewing only.{'\n\n'}
      3. Disclaimer{'\n'}
      The materials on Chitral's application are provided "as is". Chitral makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.{'\n\n'}
      4. Limitations{'\n'}
      In no event shall Chitral or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Chitral's application.
    </Text>
  </InfoPage>
);

export const PrivacyScreen = ({ navigation }) => (
  <InfoPage title="Privacy Policy" navigation={navigation}>
    <Text style={styles.legalText}>
      Your privacy is important to us.{'\n\n'}
      It is Chitral's policy to respect your privacy regarding any information we may collect from you across our application.{'\n\n'}
      We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.{'\n\n'}
      We don't share any personally identifying information publicly or with third-parties, except when required to by law.{'\n\n'}
      Our application may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept responsibility or liability for their respective privacy policies.
    </Text>
  </InfoPage>
);

export const ContactScreen = ({ navigation }) => (
  <InfoPage title="Contact Support" navigation={navigation}>
     <View style={styles.section}>
      <Text style={styles.description}>
        Have questions or need assistance? Our support team is here to help!
      </Text>
    </View>
    <View style={styles.contactItem}>
      <Text style={styles.contactLabel}>Email</Text>
      <Text style={styles.contactValue}>support@chitral.app</Text>
    </View>
    <View style={styles.contactItem}>
      <Text style={styles.contactLabel}>Phone</Text>
      <Text style={styles.contactValue}>+1 (555) 123-4567</Text>
    </View>
    <View style={styles.contactItem}>
      <Text style={styles.contactLabel}>Hours</Text>
      <Text style={styles.contactValue}>Mon-Fri, 9am - 6pm EST</Text>
    </View>
  </InfoPage>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: AppColors.textPrimary,
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textPrimary,
    marginBottom: 8,
  },
  answer: {
    fontSize: 14,
    color: AppColors.textSecondary,
    lineHeight: 22,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0F2FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepText: {
    color: '#0EA5E9',
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  stepDesc: {
    fontSize: 14,
    color: AppColors.textSecondary,
    lineHeight: 20,
  },
  legalText: {
    fontSize: 14,
    color: AppColors.textSecondary,
    lineHeight: 24,
  },
  description: {
    fontSize: 15,
    color: AppColors.textSecondary,
    lineHeight: 22,
  },
  contactItem: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
  },
  contactLabel: {
    fontSize: 12,
    color: AppColors.textSecondary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  contactValue: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textPrimary,
  },
});
