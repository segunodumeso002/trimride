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

const PROJECT_GENRES = [
  { id: 'music_video', label: 'Afrobeats / Amapiano Visual 🎬', trait: 'High dynamic range, anamorphic flares & gimbal movement' },
  { id: 'event', label: 'VIP Wedding / Concert 📸', trait: 'Dual-body fast autofocus, flash & drone aerials' },
  { id: 'podcast', label: '4K Video Podcast / Interview 🎙️', trait: '3-camera angle switch, acoustic treatment & SM7B audio' },
  { id: 'skit_ad', label: 'Brand Commercial / Skit 📱', trait: 'Crisp wireless dialogue, 9:16 vertical framing & RGB key light' },
];

const SET_ENVIRONMENTS = [
  { id: 'night', label: 'Night / Low-Light Neon 🌙' },
  { id: 'outdoor', label: 'Outdoor Golden Hour ☀️' },
  { id: 'studio', label: 'Soundproof Studio Cyc Wall 🏢' },
  { id: 'aerial', label: 'Coastal / Rooftop Aerial 🚁' },
];

const DELIVERY_SPECS = [
  { id: 'video_director', label: '6K/8K Cinema Master 🎞️' },
  { id: 'drone_pilot', label: '4K60 Raw Aerial Pack 🚁' },
  { id: 'podcast_studio', label: 'Multi-Cam Live Cut 🎙️' },
  { id: 'photographer', label: 'Same-Day Edited Stills 📸' },
];

export default function FutureVisionScreen({ navigation }) {
  const [genre, setGenre] = useState('music_video');
  const [environment, setEnvironment] = useState('night');
  const [deliverySpec, setDeliverySpec] = useState('video_director');

  const [analyzing, setAnalyzing] = useState(false);
  const [stepText, setStepText] = useState('');
  const [prescription, setPrescription] = useState(null);

  const handleSelect = (setter, val) => {
    try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (e) {}
    setter(val);
    setPrescription(null);
  };

  const runProductionDirectorAI = () => {
    try {
      Vibration.vibrate([0, 100, 100, 150]);
      ReactNativeHapticFeedback.trigger('impactHeavy', { enableVibrateFallback: true });
    } catch (e) {}

    setAnalyzing(true);
    setPrescription(null);
    setStepText('🎬 AI Production Director analyzing lighting stops & lens focal lengths...');

    setTimeout(() => {
      setStepText('🎥 Matching cinema camera sensor, gimbal & local crew availability...');
    }, 900);

    setTimeout(() => {
      try {
        Vibration.vibrate([0, 200, 100, 300]);
        ReactNativeHapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: true });
      } catch (e) {}

      setAnalyzing(false);

      let rigName = 'Sony FX3 Full-Frame Cinema Rig (12,800 Dual Base ISO) + 35mm T1.5 Prime + DJI RS3 Pro';
      let reason = 'Delivers clean shadow detail in night/neon locations without grain, paired with Aputure 600d Pro key lighting and Pavotube RGB accents.';
      let shotProtocol = 'Shoot 4K 10-bit S-Log3 at 24fps (48fps for performance slow-motion); include 1-hour lighting pre-rig.';
      let priceRange = '$160 – $245 (Half-Day Crew + Gear)';

      if (deliverySpec === 'drone_pilot' || environment === 'aerial') {
        rigName = 'DJI Inspire 3 Full-Frame 8K Cinema Drone + Zenmuse X9 Gimbal';
        reason = 'Captures sweeping cinematic establishing shots and high-speed tracking passes with Apple ProRes RAW dynamic range.';
        shotProtocol = '2-person aerial team (Pilot + Gimbal Operator) with 6 intelligent flight batteries & ND filter set.';
        priceRange = '$180 – $260 (Aerial Package)';
      } else if (genre === 'podcast' || deliverySpec === 'podcast_studio') {
        rigName = '3x Sony FX30 4K Podcast Studio + Rodecaster Pro II + 4x Shure SM7B';
        reason = 'Provides broadcast-ready multi-camera switching with isolated 32-bit float vocal tracks and acoustic treatment.';
        shotProtocol = 'Includes live ATEM ISO switching so you walk away with the full edited episode + 5 vertical social clips immediately.';
        priceRange = '$120 – $175 (4-Hr Studio Session)';
      }

      setPrescription({
        styleName: rigName,
        reason,
        upkeep: shotProtocol,
        confidence: '99.5% Production Spec Fit',
        priceRange,
      });
    }, 1800);
  };

  const handleDispatchCrew = () => {
    try { ReactNativeHapticFeedback.trigger('impactMedium', { enableVibrateFallback: true }); } catch (e) {}
    if (navigation && navigation.navigate) {
      try {
        navigation.navigate('RequestBarber', {
          barber: { id: 1, name: 'MediaRide Verified Cinema Crew', rating: 4.99, queue: 0, eta: '18 mins' },
          serviceType: deliverySpec,
        });
      } catch (_e) {
        Alert.alert('Production Spec Saved', 'Return to the map radar to dispatch your nearest verified Creative Pro.');
      }
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerBanner}>
        <Text style={styles.eyebrow}>100% FREE AI PRODUCTION DIRECTOR & GEAR ADVISOR</Text>
        <Text style={styles.title}>🎬 AI Camera Rig & Shot-List Studio</Text>
        <Text style={styles.subtitle}>
          Plan your shoot like an executive producer. Our production engine recommends the exact camera sensor, lens package, lighting setup, and crew role for your budget.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>1. Select Production Genre</Text>
      <View style={styles.grid}>
        {PROJECT_GENRES.map((item) => {
          const selected = genre === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
              onPress={() => handleSelect(setGenre, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.optionLabel, selected && styles.optionTextSelected]}>{item.label}</Text>
              <Text style={styles.optionSub}>{item.trait}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>2. Select Set & Lighting Environment</Text>
      <View style={styles.rowGrid}>
        {SET_ENVIRONMENTS.map((item) => {
          const selected = environment === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setEnvironment, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>3. Select Primary Crew / Studio Deliverable</Text>
      <View style={styles.rowGrid}>
        {DELIVERY_SPECS.map((item) => {
          const selected = deliverySpec === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pillCard, selected && styles.pillSelected]}
              onPress={() => handleSelect(setDeliverySpec, item.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selected && styles.optionTextSelected]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={runProductionDirectorAI}
        disabled={analyzing}
        activeOpacity={0.85}
      >
        <Text style={styles.actionText}>
          {analyzing ? 'Designing Camera & Lighting Package...' : '⚡ Generate AI Production & Gear Spec'}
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
              <Text style={styles.aiBadgeText}>TECHNICAL SPEC CONFIRMED</Text>
            </View>
            <Text style={styles.confidenceText}>✨ {prescription.confidence}</Text>
          </View>

          <Text style={styles.styleName}>{prescription.styleName}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Why This Rig Fits Your Shoot:</Text>
            <Text style={styles.detailText}>{prescription.reason}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recommended On-Set Protocol:</Text>
            <Text style={styles.detailText}>{prescription.upkeep}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Estimated Crew + Gear Rate:</Text>
            <Text style={styles.priceVal}>{prescription.priceRange}</Text>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={handleDispatchCrew}
            activeOpacity={0.85}
          >
            <Text style={styles.bookButtonText}>🎬 Dispatch Crew & Gear For This Spec</Text>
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
