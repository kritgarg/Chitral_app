import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, X, ArrowLeft, ArrowRight } from 'lucide-react-native';
import { AppColors } from '../constants/AppColors';

const { width } = Dimensions.get('window');

const yearlyPlans = [
  {
    title: 'Basic',
    price: '₹10,000',
    period: 'per year',
    originalPrice: '₹20,000',
    discount: '50% off',
    features: [
      { text: '100 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding', included: false },
      { text: 'Photos Only', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: false },
    ]
  },
  {
    title: 'Growth',
    price: '₹15,000',
    period: 'per year',
    originalPrice: '₹30,000',
    discount: '50% off',
    features: [
      { text: '200 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding Included', included: true },
      { text: 'Photos Only', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: false },
    ]
  },
  {
    title: 'Pro',
    price: '₹20,000',
    period: 'per year',
    originalPrice: '₹40,000',
    discount: '50% off',
    popular: true,
    features: [
      { text: '300 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding Included', included: true },
      { text: 'Photos & Videos', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: false },
    ]
  },
  {
    title: 'Enterprise',
    price: '₹50,000',
    period: 'per year',
    originalPrice: '₹1,00,000',
    discount: '50% off',
    features: [
      { text: '1 TB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding Included', included: true },
      { text: 'Photos & Videos', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: true },
    ]
  }
];

const eventPlans = [
  {
    title: 'Free Trial',
    price: 'FREE',
    period: 'Expires in 3 days',
    tag: 'Free Trial',
    features: [
      { text: '5 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding', included: false },
      { text: 'Photos Only', included: true },
      { text: 'Lifetime Access', included: false },
      { text: 'Dedicated Support', included: false },
    ]
  },
  {
    title: 'Photo Studio',
    price: '₹2,499',
    period: 'per event',
    originalPrice: '₹4,999',
    discount: '50% off',
    features: [
      { text: '50 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding Included', included: true },
      { text: 'Photos Only', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: true },
    ]
  },
  {
    title: 'Media Studio',
    price: '₹4,999',
    period: 'per event',
    originalPrice: '₹9,999',
    discount: '50% off',
    popular: true,
    features: [
      { text: '50 GB Storage', included: true },
      { text: 'Unlimited Face Searches', included: true },
      { text: 'Branding Included', included: true },
      { text: 'Photos & Videos', included: true },
      { text: 'Lifetime Access for Attendees', included: true },
      { text: 'Dedicated Support', included: true },
    ]
  }
];

export default function PricingScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState('yearly'); // 'yearly' or 'event'

  const plans = selectedTab === 'yearly' ? yearlyPlans : eventPlans;

  const renderPlanCard = (plan, index) => (
    <View key={index} style={[styles.planCard, plan.popular && styles.popularCard]}>
      {plan.popular && (
        <View style={styles.popularTagContainer}>
            <View style={styles.popularTag}>
                <Text style={styles.popularTagText}>Most Popular</Text>
            </View>
        </View>
      )}
      {plan.tag && (
        <View style={styles.popularTagContainer}>
            <View style={[styles.popularTag, { backgroundColor: '#E3F2FD' }]}>
                <Text style={[styles.popularTagText, { color: '#1565C0' }]}>{plan.tag}</Text>
            </View>
        </View>
      )}
      
      <View style={styles.cardHeader}>
        <Text style={styles.planTitle}>{plan.title}</Text>
        <Text style={styles.planPrice}>{plan.price}</Text>
        <Text style={styles.planPeriod}>{plan.period}</Text>
        
        {plan.originalPrice && (
            <View style={styles.discountRow}>
                <Text style={styles.originalPrice}>{plan.originalPrice}</Text>
                <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{plan.discount}</Text>
                </View>
            </View>
        )}
      </View>

      <View style={styles.divider} />

      <View style={styles.featuresList}>
        {plan.features.map((feature, idx) => (
          <View key={idx} style={styles.featureItem}>
            {feature.included ? (
              <Check size={18} color="#4CAF50" style={styles.featureIcon} />
            ) : (
              <X size={18} color="#BDBDBD" style={styles.featureIcon} />
            )}
            <Text style={[styles.featureText, !feature.included && styles.featureTextDisabled]}>
              {feature.text}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.selectButton}>
        <Text style={styles.selectButtonText}>Choose Plan</Text>
        <ArrowRight size={16} color={AppColors.textPrimary} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
          colors={[AppColors.softBlueBg, AppColors.softSandBg]}
          style={styles.gradientBg}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
      />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <ArrowLeft size={24} color={AppColors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Upgrade Plan</Text>
            <View style={{ width: 40 }} />
        </View>

        <View style={styles.tabContainer}>
            <TouchableOpacity 
                style={[styles.tab, selectedTab === 'yearly' && styles.activeTab]}
                onPress={() => setSelectedTab('yearly')}
            >
                <Text style={[styles.tabText, selectedTab === 'yearly' && styles.activeTabText]}>Yearly Plans</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                style={[styles.tab, selectedTab === 'event' && styles.activeTab]}
                onPress={() => setSelectedTab('event')}
            >
                <Text style={[styles.tabText, selectedTab === 'event' && styles.activeTabText]}>Event-wise Plans</Text>
            </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionDescription}>
                {selectedTab === 'yearly' 
                    ? "Commit to a year of premium features and unlimited storage."
                    : "Perfect for single events and short-term projects."}
            </Text>
            
            <View style={styles.plansGrid}>
                {plans.map(renderPlanCard)}
            </View>
            
            <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.softBackground,
  },
  gradientBg: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: AppColors.white,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: AppColors.white,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: AppColors.textSecondary,
  },
  activeTabText: {
    color: AppColors.textPrimary,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  sectionDescription: {
    textAlign: 'center',
    color: AppColors.textSecondary,
    fontSize: 15,
    marginBottom: 24,
  },
  plansGrid: {
    gap: 20,
  },
  planCard: {
    backgroundColor: AppColors.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'transparent',
    position: 'relative',
    marginTop: 8, // space for pop tag
  },
  popularCard: {
    borderColor: AppColors.accentBlue,
    borderWidth: 2,
    backgroundColor: '#F7FCFF',
  },
  popularTagContainer: {
    position: 'absolute',
    top: -14,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  popularTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularTagText: {
    color: '#1E88E5',
    fontSize: 12,
    fontWeight: '700',
  },
  cardHeader: {
    marginBottom: 20,
  },
  planTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: AppColors.textPrimary,
    marginBottom: 8,
  },
  planPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1565C0', // Strong blue usually used for pricing
    marginBottom: 4,
  },
  planPeriod: {
    fontSize: 14,
    color: AppColors.textSecondary,
    fontWeight: '500',
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discountBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  discountText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginBottom: 20,
  },
  featuresList: {
    marginBottom: 24,
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Top align for multi-line
  },
  featureIcon: {
    marginRight: 12,
    marginTop: 2, // optical alignment
  },
  featureText: {
    flex: 1,
    fontSize: 15,
    color: AppColors.textPrimary,
    lineHeight: 20,
  },
  featureTextDisabled: {
    color: '#BDBDBD',
    textDecorationLine: 'line-through',
  },
  selectButton: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.textPrimary,
  }
});
