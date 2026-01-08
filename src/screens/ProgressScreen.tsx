// src/screens/ProgressScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ProgressScreen = () => {
  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Progress Kamu</Text>
            <Text style={styles.headerSubtitle}>Terus tingkatkan belajarmu, Winata! 🔥</Text>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Target Harian */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Target Harian</Text>
              <Text style={styles.statusBadge}>On Track</Text>
            </View>

            <View style={styles.targetCard}>
              <View style={styles.circleProgress}>
                <Text style={styles.circlePercentage}>75%</Text>
              </View>
              <View style={styles.targetDetails}>
                <View style={styles.targetItem}>
                  <Text style={styles.targetLabel}>Soal Dikerjakan</Text>
                  <View style={styles.targetBar}>
                    <View style={[styles.targetBarFill, { width: '75%' }]} />
                  </View>
                  <Text style={styles.targetValue}>15/20</Text>
                </View>
                <View style={styles.targetItem}>
                  <Text style={styles.targetLabel}>Video Materi</Text>
                  <View style={styles.targetBar}>
                    <View style={[styles.targetBarFill, { width: '66%', backgroundColor: COLORS.purple }]} />
                  </View>
                  <Text style={styles.targetValue}>2/3</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Streak & Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="flame" size={32} color="#F97316" />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Hari Beruntun</Text>
            </View>
            <View style={styles.statCard}>
              <MaterialIcons name="emoji-events" size={32} color="#F59E0B" />
              <Text style={styles.statValue}>Top 5%</Text>
              <Text style={styles.statLabel}>Peringkat Kamu</Text>
            </View>
          </View>

          {/* Prediksi Kelulusan */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="analytics" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Prediksi Kelulusan</Text>
              <TouchableOpacity>
                <Text style={styles.detailLink}>Lihat Detail</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.predictionCard}>
              <Text style={styles.predictionLabel}>Peluang masuk PTN Impian</Text>
              <Text style={styles.predictionPercentage}>82%</Text>
              <Text style={styles.predictionNote}>📈 Naik 4% dari minggu lalu</Text>

              <View style={styles.predictionStats}>
                <View style={styles.predictionStat}>
                  <Text style={styles.predictionStatLabel}>SBMPTN</Text>
                  <Text style={[styles.predictionStatValue, { color: COLORS.success }]}>Tinggi</Text>
                </View>
                <View style={styles.predictionStat}>
                  <Text style={styles.predictionStatLabel}>Fasilkom UI</Text>
                  <Text style={[styles.predictionStatValue, { color: COLORS.warning }]}>Sedang</Text>
                </View>
                <View style={styles.predictionStat}>
                  <Text style={styles.predictionStatLabel}>Ilkom UGM</Text>
                  <Text style={[styles.predictionStatValue, { color: COLORS.success }]}>Tinggi</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Analisis Materi */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="assessment" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Analisis Materi</Text>
            </View>

            <View style={styles.subjectAnalysis}>
              <View style={styles.analysisItem}>
                <View style={styles.analysisHeader}>
                  <View style={[styles.analysisIcon, { backgroundColor: '#FFF7ED' }]}>
                    <Text style={styles.analysisEmoji}>Σ</Text>
                  </View>
                  <View style={styles.analysisInfo}>
                    <Text style={styles.analysisTitle}>Pengetahuan Kuantitatif</Text>
                    <Text style={styles.analysisNote}>Sangat Baik! • Pertahankan!</Text>
                  </View>
                </View>
                <View style={styles.analysisBar}>
                  <View style={[styles.analysisBarFill, { width: '85%', backgroundColor: '#F97316' }]} />
                </View>
                <Text style={styles.analysisScore}>850</Text>
              </View>

              <View style={styles.analysisItem}>
                <View style={styles.analysisHeader}>
                  <View style={[styles.analysisIcon, { backgroundColor: '#EFF6FF' }]}>
                    <Text style={styles.analysisEmoji}>📖</Text>
                  </View>
                  <View style={styles.analysisInfo}>
                    <Text style={styles.analysisTitle}>Pemahaman Bacaan</Text>
                    <Text style={styles.analysisNote}>Cukup • Perlu latihan lagi</Text>
                  </View>
                </View>
                <View style={styles.analysisBar}>
                  <View style={[styles.analysisBarFill, { width: '62%', backgroundColor: '#3B82F6' }]} />
                </View>
                <Text style={styles.analysisScore}>620</Text>
              </View>

              <View style={styles.analysisItem}>
                <View style={styles.analysisHeader}>
                  <View style={[styles.analysisIcon, { backgroundColor: '#F0FDF4' }]}>
                    <Text style={styles.analysisEmoji}>💡</Text>
                  </View>
                  <View style={styles.analysisInfo}>
                    <Text style={styles.analysisTitle}>Penalaran Umum</Text>
                    <Text style={styles.analysisNote}>Baik • Sedikit sempurna</Text>
                  </View>
                </View>
                <View style={styles.analysisBar}>
                  <View style={[styles.analysisBarFill, { width: '71%', backgroundColor: '#22C55E' }]} />
                </View>
                <Text style={styles.analysisScore}>710</Text>
              </View>

              <View style={styles.analysisItem}>
                <View style={styles.analysisHeader}>
                  <View style={[styles.analysisIcon, { backgroundColor: '#F0FDFA' }]}>
                    <Text style={styles.analysisEmoji}>🌐</Text>
                  </View>
                  <View style={styles.analysisInfo}>
                    <Text style={styles.analysisTitle}>Bahasa Inggris</Text>
                    <Text style={styles.analysisNote}>Kurang • Fokus di sini minggu ini</Text>
                  </View>
                </View>
                <View style={styles.analysisBar}>
                  <View style={[styles.analysisBarFill, { width: '54%', backgroundColor: '#06B6D4' }]} />
                </View>
                <Text style={styles.analysisScore}>540</Text>
              </View>
            </View>
          </View>

          {/* Riwayat Tryout */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="history" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Riwayat Tryout</Text>
              <TouchableOpacity>
                <Text style={styles.detailLink}>Lihat Semua</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.historyCard}>
              <View style={styles.historyItem}>
                <View>
                  <Text style={styles.historyTitle}>TRYOUT #10</Text>
                  <Text style={styles.historySubtitle}>Grand Tryout SNBT 2026 #10</Text>
                  <Text style={styles.historyDate}>Skor IRT</Text>
                </View>
                <View style={styles.historyScore}>
                  <Text style={styles.historyScoreValue}>725</Text>
                  <View style={styles.historyBadge}>
                    <Ionicons name="arrow-up" size={12} color={COLORS.success} />
                    <Text style={styles.historyBadgeText}>+45 Poin</Text>
                  </View>
                </View>
              </View>

              <View style={styles.historyItem}>
                <View>
                  <Text style={styles.historyTitle}>TRYOUT #9</Text>
                  <Text style={styles.historySubtitle}>Tryout Minggu Lalu</Text>
                  <Text style={styles.historyDate}>Tanggal</Text>
                </View>
                <View style={styles.historyScore}>
                  <Text style={styles.historyScoreValue}>680</Text>
                  <View style={[styles.historyBadge, { backgroundColor: COLORS.info + '20' }]}>
                    <Text style={[styles.historyBadgeText, { color: COLORS.info }]}>10 Jan</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SIZES.xl,
    paddingTop: 60,
    paddingBottom: SIZES.lg,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginLeft: SIZES.sm,
    flex: 1,
  },
  statusBadge: {
    backgroundColor: COLORS.success + '20',
    color: COLORS.success,
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  targetCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    flexDirection: 'row',
    ...SHADOWS.medium,
  },
  circleProgress: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 8,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.lg,
  },
  circlePercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  targetDetails: {
    flex: 1,
  },
  targetItem: {
    marginBottom: SIZES.md,
  },
  targetLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 6,
  },
  targetBar: {
    height: 8,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  targetBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  targetValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    gap: SIZES.md,
    marginTop: SIZES.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: SIZES.sm,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginTop: 4,
  },
  predictionCard: {
    backgroundColor: COLORS.text.primary,
    borderRadius: 16,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  predictionLabel: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: SIZES.sm,
  },
  predictionPercentage: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.sm,
  },
  predictionNote: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: SIZES.xl,
  },
  predictionStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  predictionStat: {
    alignItems: 'center',
  },
  predictionStatLabel: {
    fontSize: 10,
    color: COLORS.white,
    opacity: 0.8,
    marginBottom: 4,
  },
  predictionStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  subjectAnalysis: {
    gap: SIZES.md,
  },
  analysisItem: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  analysisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  analysisIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  analysisEmoji: {
    fontSize: 24,
  },
  analysisInfo: {
    flex: 1,
  },
  analysisTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  analysisNote: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  analysisBar: {
    height: 8,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SIZES.sm,
  },
  analysisBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  analysisScore: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    textAlign: 'right',
  },
  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  historyTitle: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  historySubtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  historyScore: {
    alignItems: 'flex-end',
  },
  historyScoreValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  historyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: SIZES.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  historyBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.success,
    marginLeft: 4,
  },
});

export default ProgressScreen;