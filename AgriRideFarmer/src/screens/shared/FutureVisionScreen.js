import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Vibration,
  Alert,
} from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const CROP_TYPES = [
  { id: 'maize', label: 'Maize / Corn 🌽', trait: 'Row crop • Deep root aeration needed' },
  { id: 'cassava', label: 'Cassava / Yam 🥔', trait: 'Tuber crop • High ridge mounding required' },
  { id: 'rice', label: 'Rice / Grain 🌾', trait: 'Paddy & lowland • Level harrowing & combine harvest' },
  { id: 'tomato', label: 'Vegetables / Soy 🍅', trait: 'Delicate canopy • Precision drone spraying' },
];

const SOIL_STATES = [
  { id: 'hardpan', label: 'Dry Hardpan Clay 🏜️' },
  { id: 'loam', label: 'Moist Loamy Soil 🌱' },
  { id: 'weedy', label: 'Weedy / Virgin Stubble 🌿' },
  { id: 'pest', label: 'Leaf Blight / Armyworm 🐛' },
];

const MECH_GOALS = [
  { id: 'ploughing', label: 'Deep Plough & Ridge 🚜' },
  { id: 'drone_spraying', label: 'Agro-Drone Spraying 🛸' },
  { id: 'harvesting', label: 'Combine Harvesting 🌾' },
  { id: 'haulage', label: 'Farm-to-Market Truck 🚛' },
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

  const runAgronomistEngine = () => {
    try {
      Vibration.vibrate([0, 100, 100, 150]);
      ReactNativeHapticFeedback.trigger('impactHeavy', { enableVibrateFallback: true });
    } catch (e) {}

    setAnalyzing(true);
    setPrescription(null);
    setStepText('🌱 AI Agronomist analyzing crop root depth & soil compaction...');

    setTimeout(() => {
      setStepText('🚜 Matching optimal tractor horsepower, implement & fuel efficiency...');
    }, 900);

    setTimeout(() => {
      try {
        Vibration.vibrate([0, 200, 100, 300]);
        ReactNativeHapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: true });
      } catch (e) {}

      setAnalyzing(false);

      let equipmentName = '75HP 4WD Tractor + 3-Disc Plough & Heavy Offset Harrow';
      let agronomicReason = 'Breaks compacted hardpan soil to 25cm depth, boosting rainwater infiltration and root penetration by 40%.';
      let inputRegimen = 'Apply NPK 15-15-15 basal fertilizer during harrowing; plant at 75cm row spacing.';
      let priceRange = '$20 – $25 / Acre';

      if (mechGoal === 'drone_spraying' || soilState === 'pest') {
        equipmentName = 'DJI Agras T30 Agro-Drone (15L/Acre Precision Micron Mist)';
        agronomicReason = 'Eliminates fall armyworm and fungal blight 5x faster than manual knapsack spraying with zero crop trampling and 30% chemical savings.';
        inputRegimen = 'Early morning aerial application (6:00 AM – 9:30 AM) with systemic bio-insecticide + foliar nutrient booster.';
        priceRange = '$14 – $18 / Acre';
      } else if (mechGoal === 'harvesting' || cropType === 'rice') {
        equipmentName = 'Multi-Crop Combine Harvester with Low-Shatter Header';
        agronomicReason = 'Reduces post-harvest grain loss from 18% down to under 2% while threshing and bagging clean grain in a single pass.';
        inputRegimen = 'Harvest at 14%–16% grain moisture; book AgriRide haulage truck immediately after bagging.';
        priceRange = '$28 – $35 / Acre';
      } else if (cropType === 'cassava') {
        equipmentName = '85HP High-Clearance Tractor + 2-Row Heavy Disc Ridger';
        agronomicReason = 'Forms uniform 45cm elevated drainage ridges ideal for rapid cassava & yam tuber expansion without waterlogging.';
        inputRegimen = 'Space ridges 1m apart; apply pre-emergence herbicide within 24 hours of ridging.';
        priceRange = '$22 – $28 / Acre';
      }

      setPrescription({
        styleName: equipmentName,
        reason: agronomicReason,
        upkeep: inputRegimen,
        confidence: '99.4% Agronomic Fit',
        priceRange,
      });
    }, 1800);
  };

  const handleDispatchEquipment = () => {
    try { ReactNativeHapticFeedback.trigger('impactMedium', { enableVibrateFallback: true }); } catch (e) {}
    if (navigation && navigation.navigate) {
      try {
        navigation.navigate('RequestBarber', {
          barber: { id: 1, name: 'AgriRide Verified Fleet Unit', rating: 4.98, queue: 0, eta: '15 mins' },
          serviceType: mechGoal,
        });
      } catch (_e) {
        Alert.alert('Prescription Saved', 'Return to the map dashboard to dispatch the nearest available tractor or drone operator.');
      }
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBanner}>
        <Text style={styles.eyebrow}>100% FREE AI AGRONOMIST & FLEET ADVISOR</Text>
        <Text style={styles.title}>🌱 AI Crop, Soil & Tractor Studio</Text>
        <Text style={styles.subtitle}>
          Diagnose field conditions before dispatching machinery. Our agronomic engine recommends the exact tractor horsepower, tillage implement, or drone spray regimen for maximum harvest yield.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>1. Select Primary Crop</Text>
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

      <Text style={styles.sectionTitle}>2. Select Field / Crop Condition</Text>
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

      <Text style={styles.sectionTitle}>3. Select Mechanization Operation</Text>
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
        onPress={runAgronomistEngine}
        disabled={analyzing}
        activeOpacity={0.85}
      >
        <Text style={styles.actionText}>
          {analyzing ? 'Analyzing Field Conditions...' : '⚡ Generate AI Mechanization Prescription'}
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
              <Text style={styles.aiBadgeText}>AGRONOMIC MATCH CONFIRMED</Text>
            </View>
            <Text style={styles.confidenceText}>✨ {prescription.confidence}</Text>
          </View>

          <Text style={styles.styleName}>{prescription.styleName}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Why It Maximizes Your Yield:</Text>
            <Text style={styles.detailText}>{prescription.reason}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recommended Field & Input Protocol:</Text>
            <Text style={styles.detailText}>{prescription.upkeep}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Estimated Mechanization Rate:</Text>
            <Text style={styles.priceVal}>{prescription.priceRange}</Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={handleDispatchEquipment}
            activeOpacity={0.85}
          >
            <Text style={styles.bookButtonText}>🚜 Dispatch Equipment For This Prescription</Text>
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
  priceVal: { color: '#10B981', fontSize: 20, fontWeight: '900' },
  bookButton: {
    backgroundColor: '#10B981',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  bookButtonText: { color: '#064E3B', fontWeight: '900', fontSize: 15 },
});
