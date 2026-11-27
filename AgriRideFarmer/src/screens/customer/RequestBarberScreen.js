import React, { useEffect, useState } from 'react';
import { Alert, View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Image, ActivityIndicator } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { colors, spacing } from '../../theme/tokens';
import { apiClient } from '../../services/apiClient';
import { useAppMode } from '../../context/AppModeContext';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const STYLE_PRESETS = [
  '2 Acres • Standard Disc Ploughing',
  '5 Acres • Deep Ploughing & Harrowing',
  '10+ Acres • Commercial Ridging & Seeding',
  'Combine Grain / Maize Harvesting',
  'Precision Agro-Drone Crop Spraying',
  '5-Ton Farm-Gate to Market Haulage',
];

const ACRE_OPTIONS = [1, 2, 5, 10, 25];
const SOIL_CONDITIONS = [
  { key: 'loamy', label: '🌱 Loamy / Soft', multiplier: 1.0 },
  { key: 'clay', label: '🌧️ Heavy Clay (+15%)', multiplier: 1.15 },
  { key: 'virgin', label: '🪨 Virgin / Rocky (+25%)', multiplier: 1.25 },
];

export default function RequestBarberScreen({ route, navigation }) {
  const { barber, serviceType } = route?.params || {};
  const resolvedBarberId = Number(barber?.barberId || barber?.id || barber?.barber_id || 0);
  const [service] = useState(serviceType || 'Tractor Ploughing & Ridging');
  const [selectedAcres, setSelectedAcres] = useState(2);
  const [soilKey, setSoilKey] = useState('loamy');
  const activeSoil = SOIL_CONDITIONS.find(s => s.key === soilKey) || SOIL_CONDITIONS[0];
  const baseRatePerAcre = service === 'harvesting' ? 28 : service === 'drone_spraying' ? 14 : service === 'haulage' ? 22 : 20;
  const estimatedPrice = Math.round(selectedAcres * baseRatePerAcre * activeSoil.multiplier);
  const estimatedHours = Math.max(1, (selectedAcres * 0.75 * activeSoil.multiplier).toFixed(1));
  const [loading, setLoading] = useState(false);
  const [queueLoading, setQueueLoading] = useState(true);
  const [waitingClients, setWaitingClients] = useState(Number(barber?.queue || 0));
  const [selectedPreset, setSelectedPreset] = useState('');
  const [styleOptionsExpanded, setStyleOptionsExpanded] = useState(false);
  const [notes, setNotes] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const { token } = useAppMode();
  const invalidBarber = !barber || !barber.name || !Number.isFinite(resolvedBarberId) || resolvedBarberId <= 0;

  useEffect(() => {
    const loadQueue = async () => {
      if (invalidBarber) {
        setQueueLoading(false);
        return;
      }

      try {
        const queueEntries = await apiClient.getBarberQueue(resolvedBarberId);
        setWaitingClients(Array.isArray(queueEntries) ? queueEntries.length : 0);
      } catch (_error) {
        setWaitingClients(Number(barber?.queue || 0));
      } finally {
        setQueueLoading(false);
      }
    };

    loadQueue();
  }, [barber?.queue, invalidBarber, resolvedBarberId]);

  const handlePickPhoto = async () => {
    try {
      ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true });
    } catch (_) {}

    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
        maxWidth: 1080,
        maxHeight: 1080,
      });

      if (result.didCancel) return;
      if (result.errorMessage) {
        Alert.alert('Image selection error', result.errorMessage);
        return;
      }

      if (result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setSelectedPhoto({
          uri: asset.uri,
          fileName: asset.fileName || 'haircut-reference.jpg',
          type: asset.type || 'image/jpeg',
        });
      }
    } catch (e) {
      Alert.alert('Error', 'Could not open photo gallery.');
    }
  };

  const handleRemovePhoto = () => {
    setSelectedPhoto(null);
  };

  const toggleStyleOptions = () => {
    try {
      ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true });
    } catch (_) {}
    setStyleOptionsExpanded(prev => !prev);
  };

  const requestNow = async () => {
    if (invalidBarber) {
      Alert.alert('Invalid barber', 'Please go back and select a barber again.');
      return;
    }

    if (!token) {
      Alert.alert('Sign in required', 'Please sign in again to request a barber.');
      return;
    }

    setLoading(true);
    try {
      let uploadedPhotoUrl = null;
      if (selectedPhoto) {
        setUploadingPhoto(true);
        try {
          const uploadRes = await apiClient.uploadStylePhoto(token, selectedPhoto.uri, selectedPhoto.fileName);
          uploadedPhotoUrl = uploadRes?.photoUrl || null;
        } catch (uploadErr) {
          console.warn('Photo upload warning:', uploadErr);
        } finally {
          setUploadingPhoto(false);
        }
      }

      const acreageSummary = `${selectedAcres} Acre${selectedAcres > 1 ? 's' : ''} • ${activeSoil.label} • Est. $${estimatedPrice}`;
      const combinedNotes = [acreageSummary, selectedPreset, notes.trim()].filter(Boolean).join(' • ');

      const bookingPayload = {
        barberId: resolvedBarberId,
        serviceId: null,
        bookingType: 'queue',
        referencePhoto: uploadedPhotoUrl,
        notes: combinedNotes || null,
      };

      const booking = await apiClient.createBooking(token, bookingPayload);
      ReactNativeHapticFeedback.trigger('notificationSuccess', { enableVibrateFallback: true });
      const queuePosition = Number(booking.queue_position || waitingClients + 1);
      const clientsAhead = Math.max(queuePosition - 1, 0);

      navigation.navigate('TrackBarber', {
        barber,
        service,
        bookingId: booking.id,
        queuePosition,
        clientsAhead,
        verificationPin: booking.verification_pin,
        referencePhoto: booking.reference_photo || uploadedPhotoUrl,
        notes: booking.notes || combinedNotes,
      });
    } catch (error) {
      Alert.alert('Request failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (invalidBarber) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Request unavailable</Text>
        <Text style={styles.info}>We could not load the selected barber details.</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Request {barber.name}</Text>
      <Text style={styles.info}>Live tractor & equipment dispatch with acreage pricing & 4-digit Field PIN security.</Text>

      <View style={styles.noticeCard}>
        <Text style={styles.noticeTitle}>Before you confirm dispatch</Text>
        <Text style={styles.noticeText}>We will generate a 4-digit Field Verification PIN. Share it with the tractor/equipment operator upon arrival at your farm gate to start work.</Text>
      </View>

      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>Mechanization Service</Text>
        <Text style={styles.optionValue}>{service}</Text>
      </View>

      {/* Interactive Farm Acreage & Soil Condition Calculator */}
      <View style={[styles.customCard, { borderColor: '#10B981', borderWidth: 1.5 }]}>
        <Text style={styles.customCardTitle}>📐 Interactive Farm Acreage & Fuel Calculator</Text>
        <Text style={styles.customCardSubtitle}>1. Select Farm Size (Acres):</Text>
        <View style={styles.presetChipsRow}>
          {ACRE_OPTIONS.map((acres) => {
            const isSelected = selectedAcres === acres;
            return (
              <TouchableOpacity
                key={acres}
                style={[styles.presetChip, isSelected && styles.presetChipActive]}
                onPress={() => {
                  try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (_) {}
                  setSelectedAcres(acres);
                }}
              >
                <Text style={[styles.presetChipText, isSelected && styles.presetChipTextActive]}>
                  {acres} {acres === 1 ? 'Acre' : 'Acres'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.customCardSubtitle, { marginTop: 12 }]}>2. Select Soil & Terrain Condition:</Text>
        <View style={styles.presetChipsRow}>
          {SOIL_CONDITIONS.map((soil) => {
            const isSelected = soilKey === soil.key;
            return (
              <TouchableOpacity
                key={soil.key}
                style={[styles.presetChip, isSelected && styles.presetChipActive]}
                onPress={() => {
                  try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (_) {}
                  setSoilKey(soil.key);
                }}
              >
                <Text style={[styles.presetChipText, isSelected && styles.presetChipTextActive]}>
                  {soil.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#E2E8F0', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ fontSize: 12, color: '#64748B', fontWeight: '700' }}>EST. TRACTOR FIELD TIME</Text>
            <Text style={{ fontSize: 15, color: '#0F172A', fontWeight: '800' }}>⏱️ ~{estimatedHours} hrs ({selectedAcres} ac)</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 12, color: '#047857', fontWeight: '800' }}>EST. TOTAL FARE</Text>
            <Text style={{ fontSize: 20, color: '#047857', fontWeight: '900' }}>${estimatedPrice}.00</Text>
          </View>
        </View>
      </View>

      {/* Optional Haircut Style Presets & Reference Photo Dropdown Accordion */}
      <View style={styles.dropdownCard}>
        <TouchableOpacity
          style={styles.dropdownHeader}
          activeOpacity={0.75}
          onPress={toggleStyleOptions}
          accessibilityRole="button"
          accessibilityLabel="Toggle optional haircut style and photo upload"
        >
          <View style={styles.dropdownHeaderLeft}>
            <View style={styles.dropdownTitleRow}>
              <Text style={styles.dropdownTitle}>🚜 Farm Acreage, Soil & Field Photo</Text>
              <View style={styles.optionalBadge}>
                <Text style={styles.optionalBadgeText}>Optional</Text>
              </View>
            </View>
            <Text style={styles.dropdownSubtitle} numberOfLines={1}>
              {selectedPreset || selectedPhoto
                ? [selectedPreset, selectedPhoto ? '📸 Field photo attached' : null].filter(Boolean).join(' • ')
                : 'Tap to choose acreage package or attach farmland photo'}
            </Text>
          </View>
          <View style={[styles.arrowCircle, styleOptionsExpanded && styles.arrowCircleActive]}>
            <Text style={[styles.dropdownArrow, styleOptionsExpanded && styles.dropdownArrowActive]}>
              {styleOptionsExpanded ? '▲' : '▼'}
            </Text>
          </View>
        </TouchableOpacity>

        {styleOptionsExpanded ? (
          <View style={styles.dropdownBody}>
            {/* Style Preset Section */}
            <View style={styles.innerSection}>
              <Text style={styles.innerSectionTitle}>✂️ Haircut Style Preset</Text>
              <Text style={styles.customCardSubtitle}>Select a trending style to let your barber prepare:</Text>
              <View style={styles.presetChipsRow}>
                {STYLE_PRESETS.map((preset) => {
                  const isSelected = selectedPreset === preset;
                  return (
                    <TouchableOpacity
                      key={preset}
                      style={[styles.presetChip, isSelected && styles.presetChipActive]}
                      onPress={() => {
                        try { ReactNativeHapticFeedback.trigger('impactLight', { enableVibrateFallback: true }); } catch (_) {}
                        setSelectedPreset(isSelected ? '' : preset);
                      }}
                    >
                      <Text style={[styles.presetChipText, isSelected && styles.presetChipTextActive]}>
                        {preset}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.innerDivider} />

            {/* Reference Photo Upload Section */}
            <View style={styles.innerSection}>
              <Text style={styles.innerSectionTitle}>📸 Haircut Reference Photo</Text>
              <Text style={styles.customCardSubtitle}>Show your barber the exact cut or taper look you want:</Text>
              {selectedPhoto ? (
                <View style={styles.photoPreviewCard}>
                  <Image source={{ uri: selectedPhoto.uri }} style={styles.photoPreview} />
                  <View style={styles.photoInfoWrap}>
                    <Text style={styles.photoTitle}>Attached Photo</Text>
                    <Text style={styles.photoSubtitle}>Ready for your barber</Text>
                    <TouchableOpacity style={styles.removePhotoButton} onPress={handleRemovePhoto}>
                      <Text style={styles.removePhotoText}>✕ Remove</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <TouchableOpacity style={styles.uploadPhotoButton} onPress={handlePickPhoto}>
                  <Text style={styles.uploadPhotoIcon}>📷</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.uploadPhotoTitle}>Choose Photo from Gallery</Text>
                    <Text style={styles.uploadPhotoSubtitle}>Attach style inspiration photo</Text>
                  </View>
                  <Text style={styles.uploadPhotoArrow}>➔</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : null}
      </View>

      {/* Custom Farm Notes Input */}
      <View style={styles.customCard}>
        <Text style={styles.customCardTitle}>📝 Farm Access & Field Instructions</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="e.g. Enter via North farm road near river bridge, maize stalks cleared..."
          placeholderTextColor="#94A3B8"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={2}
          maxLength={200}
        />
      </View>

      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>Estimated Mechanization Cost ({selectedAcres} Acres)</Text>
        <Text style={styles.optionValue}>${estimatedPrice}.00 (Includes Fuel & Operator)</Text>
      </View>

      <View style={styles.optionCard}>
        <Text style={styles.optionTitle}>Current waiting list</Text>
        <Text style={styles.optionValue}>
          {queueLoading ? 'Checking the latest queue...' : `${waitingClients} client${waitingClients === 1 ? '' : 's'} waiting`}
        </Text>
      </View>

      <View style={[styles.optionCard, { backgroundColor: '#F0FDF4', borderColor: '#86EFAC', borderWidth: 1 }]}>
        <Text style={[styles.optionTitle, { color: '#166534' }]}>🗺️ Demand Radar Routing</Text>
        <Text style={[styles.optionValue, { color: '#15803D' }]}>Active Hotspot GPS Lock (1.2x Peak Demand)</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, (loading || uploadingPhoto) && { opacity: 0.7 }]}
        onPress={requestNow}
        disabled={loading || uploadingPhoto}
      >
        {loading || uploadingPhoto ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ActivityIndicator color="#FFF" size="small" style={{ marginRight: 8 }} />
            <Text style={styles.buttonText}>{uploadingPhoto ? 'Uploading style photo...' : 'Requesting...'}</Text>
          </View>
        ) : (
          <Text style={styles.buttonText}>Request Now</Text>
        )}
      </TouchableOpacity>
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.paper, padding: spacing.lg },
  scrollContainer: { flex: 1, backgroundColor: colors.paper },
  scrollContent: { padding: spacing.lg, flexGrow: 1 },
  title: { fontSize: 28, fontWeight: '800', color: colors.charcoal },
  info: { marginTop: spacing.xs, color: colors.steel, marginBottom: spacing.md },
  noticeCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.soft,
  },
  noticeTitle: {
    color: colors.charcoal,
    fontSize: 15,
    fontWeight: '800',
  },
  noticeText: {
    color: colors.steel,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  optionCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  optionTitle: { color: colors.steel, fontSize: 13, marginBottom: spacing.xs },
  optionValue: { color: colors.charcoal, fontSize: 18, fontWeight: '700' },
  button: {
    marginTop: spacing.md,
    backgroundColor: colors.ink,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    opacity: 1,
  },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700' },
  dropdownCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.soft,
    overflow: 'hidden',
  },
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  dropdownHeaderLeft: {
    flex: 1,
    marginRight: 10,
  },
  dropdownTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownTitle: {
    color: colors.charcoal,
    fontSize: 15,
    fontWeight: '800',
  },
  optionalBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  optionalBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.steel,
  },
  dropdownSubtitle: {
    color: colors.steel,
    fontSize: 12,
    marginTop: 4,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  arrowCircleActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  dropdownArrow: {
    fontSize: 12,
    color: colors.charcoal,
    fontWeight: '700',
  },
  dropdownArrowActive: {
    color: colors.white,
  },
  dropdownBody: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  innerSection: {
    marginTop: 4,
  },
  innerSectionTitle: {
    color: colors.charcoal,
    fontSize: 14,
    fontWeight: '800',
  },
  innerDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  customCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.soft,
  },
  customCardTitle: {
    color: colors.charcoal,
    fontSize: 15,
    fontWeight: '800',
  },
  customCardSubtitle: {
    color: colors.steel,
    fontSize: 12,
    marginTop: 3,
    marginBottom: 10,
  },
  presetChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  presetChip: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 6,
    marginBottom: 8,
  },
  presetChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  presetChipText: {
    color: colors.charcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  presetChipTextActive: {
    color: colors.white,
    fontWeight: '800',
  },
  uploadPhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 12,
  },
  uploadPhotoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  uploadPhotoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.charcoal,
  },
  uploadPhotoSubtitle: {
    fontSize: 12,
    color: colors.steel,
    marginTop: 2,
  },
  uploadPhotoArrow: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.steel,
  },
  photoPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  photoPreview: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    marginRight: 12,
  },
  photoInfoWrap: {
    flex: 1,
  },
  photoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.charcoal,
  },
  photoSubtitle: {
    fontSize: 12,
    color: '#16A34A',
    fontWeight: '600',
    marginTop: 2,
  },
  removePhotoButton: {
    marginTop: 6,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
  },
  removePhotoText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
  notesInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    color: colors.charcoal,
    minHeight: 56,
    textAlignVertical: 'top',
  },
});
