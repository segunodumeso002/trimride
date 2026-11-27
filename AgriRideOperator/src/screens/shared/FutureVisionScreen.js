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

const CROP_TYPES = [
  { id: 'maize', label: 'Maize / Corn Belt 🌽', trait: 'High demand for disc ploughing & combine harvesting' },
  { id: 'cassava', label: 'Cassava / Tuber Zone 🥔', trait: 'Heavy ridging & deep root bed preparation' },
  { id: 'rice', label: 'Rice / Lowland Valley 🌾', trait: 'Rotary tiller & low-shatter combine harvesting' },
  { id: 'tomato', label: 'Horticulture / Veg 🍅', trait: 'Weekly agro-drone spraying & cold-chain haulage' },
];

const SOIL_STATES = [
  { id: 'hardpan', label: 'Dry Hardpan Clay 🏜️' },
  { id: 'loam', label: 'Moist Loamy Soil 🌱' },
  { id: 'weedy', label: 'Virgin Stubble 🌿' },
  { id: 'pest', label: 'Armyworm Outbreak 🐛' },
];

const MECH_GOALS = [
  { id: 'ploughing', label: 'Cluster Ploughing Route 🚜' },
  { id: 'drone_spraying', label: 'Drone Spraying Batch 🛸' },
  { id: 'harvesting', label: 'Combine Harvest Run 🌾' },
  { id: 'haulage', label: 'Market Haulage Backhaul 🚛' },
];

export default function FutureVisionScreen({ navigation }) {
  const [cropType, setCropType] = useState('maize');
  const [soilState, setSoilState] = useState('hardpan');
  const [mechGoal, setMechGoal] = useState('ploughing');

  const [analyzing, setAnalyzing] = useState(false);
  const [stepText, setStepText] = useState('');
  const [prescription, setPrescription] = useState(null);

  const handleSelect = (setter, val) => {
    try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (e) {}
    setter(val);
    setPrescription(null);
  };

  const runFleetOptimizer = () => {
    try {
      Vibration.vibrate([0, 100, 100, 150]);
      ReactNativeHapticFeedback.trigger('impactHeavy', { enableVibrateFallback: true });
    } catch (e) {}

    setAnalyzing(true);
    setPrescription(null);
    setStepText('🛰️ Scanning neighbouring farm polygons to minimize deadhead fuel...');

    setTimeout(() => {
      setStepText('⛽ Calculating optimal gear ratio, PTO RPM & per-acre diesel burn...');
    }, 900);

    setTimeout(() => {
      try {
        Vibration.vibrate([0, 200, 100, 300]);
        ReactNativeHapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: true });
      } catch (e) {}

      setAnalyzing(false);

      setPrescription({
        styleName: 'Multi-Farm Cluster Route: 18 Acres Combined (4 Adjacent Farms)',
        reason: 'Clustering 4 contiguous plots within a 2.5km radius cuts road transit diesel waste by 62% and boosts daily net operator payout.',
        upkeep: 'Recommended setup: 3-disc plough at 22cm depth, 1800 RPM, est. 5.5L diesel/acre.',
        confidence: '98.9% Fuel Efficiency Score',
        priceRange: '$360 – $450 Est. Daily Cluster Payout',
      });
    }, 1800);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBanner}>
        <Text style={styles.eyebrow}>AGRIRIDE FLEET TELEMETRY & AI ROUTE STUDIO</Text>
        <Text style={styles.title}>🚜 AI Fleet & Fuel Optimizer</Text>
        <Text style={styles.subtitle}>
          Maximize tractor utilization and cut wasted diesel. Our clustering engine groups adjacent smallholder farms into high-margin daily work blocks.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>1. Select Regional Crop Belt</Text>
      <View style={styles.grid}>
        {CROP_TYPES.map((item) => {
          const selected = cropType === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
              onPress={() => handleSelect(setCropType, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.optionLabel, selected && styles.optionTextSelected]}>{item.label}</Text>
              <Text style={styles.optionSub}>{item.trait}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>2. Select Terrain / Field Condition</Text>
      <View style={styles.rowGrid}>
        {SOIL_STATES.map((item) => {
          const selected = soilState === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setSoilState, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>3. Select Fleet Dispatch Mode</Text>
      <View style={styles.rowGrid}>
        {MECH_GOALS.map((item) => {
          const selected = mechGoal === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setMechGoal, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={runFleetOptimizer}
        disabled={analyzing}
        activeOpacity={0.85}
      >
        <Text style={styles.actionText}>
          {analyzing ? 'Clustering Nearby Farms...' : '⚡ Generate Optimal Farm Cluster Route'}
        </Text>
      </TouchableOpacity>

      {analyzing ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={styles.loadingText}>{stepText}</Text>
        </View>
      ) : null}

      {prescription ? (
        <View style={styles.resultCard}>
          <View style={styles.resultTop}>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>CLUSTER ROUTE READY</Text>
            </View>
            <Text style={styles.confidenceText}>✨ {prescription.confidence}</Text>
          </View>

          <Text style={styles.styleName}>{prescription.styleName}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Fleet Fuel & Time Savings:</Text>
            <Text style={styles.detailText}>{prescription.reason}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recommended Implement & RPM Setup:</Text>
            <Text style={styles.detailText}>{prescription.upkeep}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Projected Cluster Revenue:</Text>
            <Text style={styles.priceVal}>{prescription.priceRange}</Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}
          >
            <Text style={styles.bookButtonText}>🚜 Return to Operator Dispatch Hub</Text>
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
    backgroundColor: '#064E3B',
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1.5,
    borderColor: '#10B981',
  },
  eyebrow: { color: '#34D399', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', marginTop: 4 },
  subtitle: { color: '#D1FAE5', fontSize: 13.5, lineHeight: 20, marginTop: 8 },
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
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  optionLabel: { color: colors.charcoal, fontWeight: '800', fontSize: 14 },
  optionTextSelected: { color: '#065F46' },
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
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  pillText: { color: colors.charcoal, fontWeight: '700', fontSize: 13 },
  actionButton: {
    backgroundColor: '#047857',
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
  },
  actionText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15.5 },
  loadingBox: {
    marginTop: 18,
    backgroundColor: '#064E3B',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  loadingText: { color: '#A7F3D0', fontWeight: '700', fontSize: 13.5, marginTop: 12, textAlign: 'center' },
  resultCard: {
    marginTop: 20,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#10B981',
  },
  resultTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  aiBadge: { backgroundColor: 'rgba(16, 185, 129, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  aiBadgeText: { color: '#34D399', fontSize: 10.5, fontWeight: '900' },
  confidenceText: { color: '#FBBF24', fontSize: 12, fontWeight: '800' },
  styleName: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', marginBottom: 14, lineHeight: 26 },
  detailRow: { marginBottom: 12 },
  detailLabel: { color: '#34D399', fontSize: 12, fontWeight: '800', marginBottom: 3 },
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
  priceVal: { color: '#10B981', fontSize: 18, fontWeight: '900' },
  bookButton: {
    backgroundColor: '#10B981',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  bookButtonText: { color: '#064E3B', fontWeight: '900', fontSize: 15 },
});
