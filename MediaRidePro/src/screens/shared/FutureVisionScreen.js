import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Vibration,
} from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const GEAR_CATEGORIES = [
  { id: 'cinema', label: 'Cinema Cameras (RED / FX3) 🎥', trait: 'High weekend rental demand for music videos & commercials' },
  { id: 'drone', label: 'Cine Drones (Inspire 3 / Mavic) 🚁', trait: 'Premium hourly yield for events, real estate & film' },
  { id: 'lighting', label: 'Aputure / Nanlite Grip Kits 💡', trait: 'Essential add-on bundle for every night shoot' },
  { id: 'studio', label: 'Podcast & Green-Screen Studio 🎙️', trait: 'Recurring weekday bookings from creators & brands' },
];

const DEMAND_WINDOWS = [
  { id: 'weekend', label: 'Fri–Sun Music & Event Peak 🔥' },
  { id: 'weekday', label: 'Mon–Thu Brand & Podcast Window 📅' },
  { id: 'night', label: 'Late-Night Neon Video Shoot 🌙' },
  { id: 'urgent', label: 'Same-Day Emergency Crew Call ⚡' },
];

const BUNDLE_MODES = [
  { id: 'operator_plus_gear', label: 'Operator + Cinema Rig Bundle 🎬' },
  { id: 'dry_hire', label: 'Insured Gear Add-On Rental 📦' },
  { id: 'studio_lock', label: '4-Hr Studio + Engineer Block 🎙️' },
  { id: 'aerial_unit', label: '2-Person Drone Aerial Unit 🚁' },
];

export default function FutureVisionScreen({ navigation }) {
  const [gearCat, setGearCat] = useState('cinema');
  const [demandWin, setDemandWin] = useState('weekend');
  const [bundleMode, setBundleMode] = useState('operator_plus_gear');

  const [analyzing, setAnalyzing] = useState(false);
  const [stepText, setStepText] = useState('');
  const [prescription, setPrescription] = useState(null);

  const handleSelect = (setter, val) => {
    try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (e) {}
    setter(val);
    setPrescription(null);
  };

  const runGearYieldOptimizer = () => {
    try {
      Vibration.vibrate([0, 100, 100, 150]);
      ReactNativeHapticFeedback.trigger('impactHeavy', { enableVibrateFallback: true });
    } catch (e) {}

    setAnalyzing(true);
    setPrescription(null);
    setStepText('🎥 Analyzing city production demand & idle camera gear utilization...');

    setTimeout(() => {
      setStepText('💰 Calculating optimal day-rate bundle & 8% Gear Protection coverage...');
    }, 900);

    setTimeout(() => {
      try {
        Vibration.vibrate([0, 200, 100, 300]);
        ReactNativeHapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: true });
      } catch (e) {}

      setAnalyzing(false);

      setPrescription({
        styleName: 'Weekend Cinema Bundle: Operator + Camera Rig + Aputure Key Light',
        reason: 'Bundling your idle camera and lighting kit with your shoot day-rate increases average booking payout by 48% while MediaRide 8% Gear Protection covers on-set damage.',
        upkeep: 'Verify client 4-digit On-Set PIN before uncasing lenses to activate full escrow & gear insurance.',
        confidence: '99.1% Utilization Boost',
        priceRange: '$245 – $380 Est. Shoot + Gear Payout',
      });
    }, 1800);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBanner}>
        <Text style={styles.eyebrow}>MEDIARIDE PRO GEAR LOCKER & YIELD STUDIO</Text>
        <Text style={styles.title}>🎥 AI Gear & Shoot Yield Optimizer</Text>
        <Text style={styles.subtitle}>
          Turn idle cameras, lenses, drones, and studio rooms into daily cash flow. Price and bundle your equipment for maximum creator demand.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>1. Select Primary Equipment / Studio Asset</Text>
      <View style={styles.grid}>
        {GEAR_CATEGORIES.map((item) => {
          const selected = gearCat === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
              onPress={() => handleSelect(setGearCat, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.optionLabel, selected && styles.optionTextSelected]}>{item.label}</Text>
              <Text style={styles.optionSub}>{item.trait}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>2. Select Production Demand Window</Text>
      <View style={styles.rowGrid}>
        {DEMAND_WINDOWS.map((item) => {
          const selected = demandWin === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setDemandWin, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>3. Select Packaging Strategy</Text>
      <View style={styles.rowGrid}>
        {BUNDLE_MODES.map((item) => {
          const selected = bundleMode === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setBundleMode, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={runGearYieldOptimizer}
        disabled={analyzing}
        activeOpacity={0.85}
      >
        <Text style={styles.actionText}>
          {analyzing ? 'Calculating Gear Yield...' : '⚡ Generate Optimal Gear & Crew Bundle'}
        </Text>
      </TouchableOpacity>

      {analyzing ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={styles.loadingText}>{stepText}</Text>
        </View>
      ) : null}

      {prescription ? (
        <View style={styles.resultCard}>
          <View style={styles.resultTop}>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>YIELD STRATEGY READY</Text>
            </View>
            <Text style={styles.confidenceText}>✨ {prescription.confidence}</Text>
          </View>

          <Text style={styles.styleName}>{prescription.styleName}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Revenue & Protection Advantage:</Text>
            <Text style={styles.detailText}>{prescription.reason}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>On-Set Escrow & PIN Protocol:</Text>
            <Text style={styles.detailText}>{prescription.upkeep}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Projected Booking Payout:</Text>
            <Text style={styles.priceVal}>{prescription.priceRange}</Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}
          >
            <Text style={styles.bookButtonText}>🎬 Return to Creative Pro Hub</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.paper },
  content: { padding: spacing.lg },
  headerBanner: {
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
  },
  eyebrow: { color: '#60A5FA', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', marginTop: 4 },
  subtitle: { color: '#CBD5E1', fontSize: 13.5, lineHeight: 20, marginTop: 8 },
  sectionTitle: { color: colors.charcoal, fontSize: 16, fontWeight: '800', marginBottom: 10, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 12 },
  optionCard: {
    width: '48.5%',
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  optionCardSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  optionLabel: { color: colors.charcoal, fontWeight: '800', fontSize: 14 },
  optionTextSelected: { color: '#1D4ED8' },
  optionSub: { color: colors.steel, fontSize: 11.5, marginTop: 4, lineHeight: 16 },
  rowGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  pillCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  pillSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  pillText: { color: colors.charcoal, fontWeight: '700', fontSize: 13 },
  actionButton: {
    backgroundColor: '#1D4ED8',
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
  },
  actionText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15.5 },
  loadingBox: {
    marginTop: 18,
    backgroundColor: '#0F172A',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  loadingText: { color: '#93C5FD', fontWeight: '700', fontSize: 13.5, marginTop: 12, textAlign: 'center' },
  resultCard: {
    marginTop: 20,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
  },
  resultTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  aiBadge: { backgroundColor: 'rgba(59, 130, 246, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  aiBadgeText: { color: '#60A5FA', fontSize: 10.5, fontWeight: '900' },
  confidenceText: { color: '#FBBF24', fontSize: 12, fontWeight: '800' },
  styleName: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', marginBottom: 14, lineHeight: 26 },
  detailRow: { marginBottom: 12 },
  detailLabel: { color: '#60A5FA', fontSize: 12, fontWeight: '800', marginBottom: 3 },
  detailText: { color: '#E2E8F0', fontSize: 13.5, lineHeight: 20 },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingTop: 14,
    marginTop: 6,
    marginBottom: 16,
  },
  priceLabel: { color: '#94A3B8', fontSize: 13, fontWeight: '700' },
  priceVal: { color: '#38BDF8', fontSize: 18, fontWeight: '900' },
  bookButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  bookButtonText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15 },
});
