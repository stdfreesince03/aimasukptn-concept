// src/screens/HomeScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { VIDEOS } from '../data/mockData';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>W</Text>
          </View>
          <View>
            <Text style={styles.greeting}>Selamat Pagi,</Text>
            <Text style={styles.userName}>Winata</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconButtonText}>🌙</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconButtonText}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Daily Goal Card */}
      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View>
            <Text style={styles.goalLabel}>Target Harian</Text>
            <Text style={styles.goalDay}>Hari ke-12</Text>
          </View>
          <Text style={styles.goalBadge}>80% Selesai</Text>
        </View>

        <Text style={styles.goalTitle}>Penalaran Umum</Text>
        <Text style={styles.goalSubtitle}>Bab 3: Logika Matematika Lanjutan</Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '80%' }]} />
        </View>

        <View style={styles.goalStats}>
          <View style={styles.goalStat}>
            <Text style={styles.goalStatLabel}>Soal Dikerjakan</Text>
            <Text style={styles.goalStatValue}>8/20</Text>
          </View>
          <View style={styles.goalStat}>
            <Text style={styles.goalStatLabel}>Video Materi</Text>
            <Text style={styles.goalStatValue}>2/3</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueButtonText}>▶ Lanjutkan Belajar</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Access */}
      <View style={styles.quickAccess}>
        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Materi' as never)}
        >
          <View style={[styles.quickAccessIcon, { backgroundColor: '#FFF7ED' }]}>
            <Text style={styles.quickAccessEmoji}>📚</Text>
          </View>
          <Text style={styles.quickAccessText}>Materi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('BankSoal' as never)}
        >
          <View style={[styles.quickAccessIcon, { backgroundColor: '#EFF6FF' }]}>
            <Text style={styles.quickAccessEmoji}>📝</Text>
          </View>
          <Text style={styles.quickAccessText}>Bank Soal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Tryout' as never)}
        >
          <View style={[styles.quickAccessIcon, { backgroundColor: '#F0FDFA' }]}>
            <Text style={styles.quickAccessEmoji}>🏆</Text>
          </View>
          <Text style={styles.quickAccessText}>Tryout</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickAccessItem}
          onPress={() => navigation.navigate('Progress' as never)}
        >
          <View style={[styles.quickAccessIcon, { backgroundColor: '#F0FDF4' }]}>
            <Text style={styles.quickAccessEmoji}>📊</Text>
          </View>
          <Text style={styles.quickAccessText}>Analisis</Text>
        </TouchableOpacity>
      </View>

      {/* Continue Learning Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Lanjutkan Belajar</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <TouchableOpacity style={styles.learningCard}>
            <View style={[styles.learningCardBadge, { backgroundColor: '#FEE2E2' }]}>
              <Text style={styles.learningCardBadgeText}>PENALARAN MATEMATIKA</Text>
            </View>
            <Text style={styles.learningCardTitle}>Geometri Ruang: Volume & Luas</Text>
            <Text style={styles.learningCardMeta}>Video • 12 Menit tersisa</Text>
            <View style={styles.learningCardProgress}>
              <View style={[styles.learningCardProgressFill, { width: '60%' }]} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.learningCard}>
            <View style={[styles.learningCardBadge, { backgroundColor: '#DBEAFE' }]}>
              <Text style={styles.learningCardBadgeText}>PENGETAHUAN</Text>
            </View>
            <Text style={styles.learningCardTitle}>Fungsi Matematika Komposisi</Text>
            <Text style={styles.learningCardMeta}>Kuis • 5 Soal tersisa</Text>
            <View style={styles.learningCardProgress}>
              <View style={[styles.learningCardProgressFill, { width: '40%', backgroundColor: COLORS.info }]} />
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Upcoming Event */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Agenda Mendatang</Text>
        </View>

        <View style={styles.eventCard}>
          <View style={styles.eventDate}>
            <Text style={styles.eventDateMonth}>DES</Text>
            <Text style={styles.eventDateDay}>24</Text>
          </View>
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>Grand Tryout SNBT 2026 #8</Text>
            <Text style={styles.eventTime}>08:00 - 12:00 WIB • Online</Text>
          </View>
          <TouchableOpacity style={styles.eventButton}>
            <Text style={styles.eventButtonText}>Daftar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recommended Videos */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Direkomendasikan Untukmu</Text>
        </View>

        <View style={styles.videoCard}>
          <View style={styles.videoThumbnail}>
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
          </View>
          <View style={styles.videoInfo}>
            <View style={styles.videoBadge}>
              <Text style={styles.videoBadgeText}>PREMIUM</Text>
            </View>
            <Text style={styles.videoTitle}>Trik Cepat Mengerjakan Soal Penalaran Umum</Text>
            <Text style={styles.videoDescription}>
              Pelajari cara mengidentifikasi pola logika dalam waktu kurang dari 10 detik
            </Text>
          </View>
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.xl,
    paddingTop: 60,
    paddingBottom: SIZES.xl,
    backgroundColor: COLORS.white,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  greeting: {
    fontSize: 14,
    color: COLORS.text.secondary,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SIZES.sm,
  },
  iconButtonText: {
    fontSize: 20,
  },
  goalCard: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 20,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.md,
  },
  goalLabel: {
    color: COLORS.white,
    fontSize: 14,
    opacity: 0.9,
  },
  goalDay: {
    color: COLORS.white,
    fontSize: 12,
    opacity: 0.8,
    marginTop: 2,
  },
  goalBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 12,
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  goalTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  goalSubtitle: {
    color: COLORS.white,
    fontSize: 14,
    opacity: 0.9,
    marginBottom: SIZES.lg,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SIZES.lg,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 4,
  },
  goalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.lg,
  },
  goalStat: {},
  goalStatLabel: {
    color: COLORS.white,
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 4,
  },
  goalStatValue: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    alignItems: 'center',
  },
  continueButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  quickAccess: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xxl,
  },
  quickAccessItem: {
    alignItems: 'center',
  },
  quickAccessIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  quickAccessEmoji: {
    fontSize: 28,
  },
  quickAccessText: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  section: {
    marginTop: SIZES.xxl,
    paddingHorizontal: SIZES.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  horizontalScroll: {
    marginHorizontal: -SIZES.xl,
    paddingHorizontal: SIZES.xl,
  },
  learningCard: {
    width: width * 0.75,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginRight: SIZES.md,
    ...SHADOWS.small,
  },
  learningCardBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: SIZES.md,
  },
  learningCardBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  learningCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.sm,
  },
  learningCardMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: SIZES.md,
  },
  learningCardProgress: {
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  learningCardProgressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  eventDate: {
    width: 60,
    height: 60,
    backgroundColor: COLORS.gray[100],
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  eventDateMonth: {
    fontSize: 10,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  eventDateDay: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  eventButton: {
    backgroundColor: COLORS.text.primary,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.sm,
    borderRadius: 12,
  },
  eventButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  videoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  videoThumbnail: {
    height: 180,
    backgroundColor: COLORS.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 29, 92, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    color: COLORS.white,
    fontSize: 24,
    marginLeft: 4,
  },
  videoInfo: {
    padding: SIZES.lg,
  },
  videoBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F3E8FF',
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: SIZES.sm,
  },
  videoBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.purple,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.sm,
  },
  videoDescription: {
    fontSize: 14,
    color: COLORS.text.secondary,
    lineHeight: 20,
  },
});

export default HomeScreen;
