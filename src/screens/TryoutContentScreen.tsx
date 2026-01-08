// src/screens/TryoutContentScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal, Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { TRYOUTS } from '../data/mockData';

const TryoutContentScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { tryoutId } = route.params as { tryoutId: string };
  const [showStartModal, setShowStartModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'leaderboard' | 'discussion'>('overview');

  // Get tryout data
  const tryout = TRYOUTS.find(t => t.id === tryoutId) || TRYOUTS[0];

  // Mock sections
  const sections = [
    {
      id: 'tps',
      name: 'Tes Potensi Skolastik',
      icon: '🧠',
      color: '#F97316',
      questionCount: 35,
      duration: 45,
      subsections: [
        { name: 'Penalaran Umum', questions: 15 },
        { name: 'Pengetahuan Kuantitatif', questions: 10 },
        { name: 'Literasi', questions: 10 },
      ],
    },
    {
      id: 'literasi',
      name: 'Literasi Bahasa',
      icon: '📖',
      color: '#22C55E',
      questionCount: 30,
      duration: 45,
      subsections: [
        { name: 'Literasi Indonesia', questions: 15 },
        { name: 'Literasi Inggris', questions: 15 },
      ],
    },
    {
      id: 'tka',
      name: 'Tes Kemampuan Akademik',
      icon: '🔬',
      color: '#3B82F6',
      questionCount: 45,
      duration: 60,
      subsections: [
        { name: 'Matematika', questions: 15 },
        { name: 'Fisika', questions: 10 },
        { name: 'Kimia', questions: 10 },
        { name: 'Biologi', questions: 10 },
      ],
    },
  ];

  // Mock leaderboard
  const leaderboard = [
    { rank: 1, name: 'Ahmad Rizki', score: 785, avatar: 'A', time: '2h 15m' },
    { rank: 2, name: 'Siti Nurhaliza', score: 772, avatar: 'S', time: '2h 20m' },
    { rank: 3, name: 'Budi Santoso', score: 768, avatar: 'B', time: '2h 18m' },
    { rank: 4, name: 'Dewi Kartika', score: 755, avatar: 'D', time: '2h 25m' },
    { rank: 5, name: 'Winata (Kamu)', score: 742, avatar: 'W', time: '2h 30m', isCurrentUser: true },
  ];

  // Mock statistics
  const stats = {
    participants: 12847,
    averageScore: 645,
    highestScore: 785,
    passingRate: 68,
  };

  const totalQuestions = sections.reduce((acc, s) => acc + s.questionCount, 0);
  const totalDuration = sections.reduce((acc, s) => acc + s.duration, 0);

  const getStatusInfo = () => {
    switch (tryout.status) {
      case 'registered':
        return {
          statusText: 'Sudah Terdaftar',
          statusColor: COLORS.success,
          buttonText: 'Mulai Tryout Sekarang',
          buttonColor: COLORS.success,
          canStart: true,
        };
      case 'upcoming':
        return {
          statusText: 'Akan Datang',
          statusColor: COLORS.info,
          buttonText: 'Daftar Sekarang',
          buttonColor: COLORS.primary,
          canStart: false,
        };
      case 'ongoing':
        return {
          statusText: 'Sedang Berlangsung',
          statusColor: COLORS.warning,
          buttonText: 'Mulai Tryout',
          buttonColor: COLORS.primary,
          canStart: true,
        };
      case 'completed':
        return {
          statusText: 'Selesai',
          statusColor: COLORS.success,
          buttonText: 'Lihat Pembahasan',
          buttonColor: COLORS.warning,
          canStart: false,
        };
      default:
        return {
          statusText: 'Tersedia',
          statusColor: COLORS.gray[400],
          buttonText: 'Mulai Tryout',
          buttonColor: COLORS.primary,
          canStart: true,
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{tryout.title}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusInfo.statusColor + '20' }]}>
              <View style={[styles.statusDot, { backgroundColor: statusInfo.statusColor }]} />
              <Text style={[styles.statusText, { color: statusInfo.statusColor }]}>
                {statusInfo.statusText}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-social-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
              style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
              onPress={() => setActiveTab('overview')}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.tabTextActive]}>
              Info Tryout
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
              style={[styles.tab, activeTab === 'leaderboard' && styles.tabActive]}
              onPress={() => setActiveTab('leaderboard')}
          >
            <Text style={[styles.tabText, activeTab === 'leaderboard' && styles.tabTextActive]}>
              Peringkat
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
              style={[styles.tab, activeTab === 'discussion' && styles.tabActive]}
              onPress={() => setActiveTab('discussion')}
          >
            <Text style={[styles.tabText, activeTab === 'discussion' && styles.tabTextActive]}>
              Diskusi
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'overview' && (
              <>
                {/* Quick Info Card */}
                <View style={styles.quickInfoCard}>
                  <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                      <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                      <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Tanggal</Text>
                        <Text style={styles.infoValue}>{tryout.date}</Text>
                      </View>
                    </View>
                    <View style={styles.infoItem}>
                      <Ionicons name="time-outline" size={20} color={COLORS.primary} />
                      <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Waktu</Text>
                        <Text style={styles.infoValue}>{tryout.startTime} WIB</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                      <MaterialIcons name="help-outline" size={20} color={COLORS.primary} />
                      <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Jumlah Soal</Text>
                        <Text style={styles.infoValue}>{totalQuestions} Soal</Text>
                      </View>
                    </View>
                    <View style={styles.infoItem}>
                      <Ionicons name="hourglass-outline" size={20} color={COLORS.primary} />
                      <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Durasi</Text>
                        <Text style={styles.infoValue}>{totalDuration} Menit</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Statistics Card */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Statistik</Text>
                  <View style={styles.statsCard}>
                    <View style={styles.statItem}>
                      <Ionicons name="people" size={24} color={COLORS.primary} />
                      <Text style={styles.statValue}>{stats.participants.toLocaleString()}</Text>
                      <Text style={styles.statLabel}>Peserta</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                      <MaterialIcons name="assessment" size={24} color={COLORS.warning} />
                      <Text style={styles.statValue}>{stats.averageScore}</Text>
                      <Text style={styles.statLabel}>Rata-rata Skor</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                      <MaterialIcons name="emoji-events" size={24} color="#F59E0B" />
                      <Text style={styles.statValue}>{stats.highestScore}</Text>
                      <Text style={styles.statLabel}>Skor Tertinggi</Text>
                    </View>
                  </View>
                </View>

                {/* Sections */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Struktur Soal</Text>
                  {sections.map((section, index) => (
                      <View key={section.id} style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                          <View style={[styles.sectionIcon, { backgroundColor: section.color + '20' }]}>
                            <Text style={styles.sectionEmoji}>{section.icon}</Text>
                          </View>
                          <View style={styles.sectionInfo}>
                            <Text style={styles.sectionName}>{section.name}</Text>
                            <View style={styles.sectionMeta}>
                              <View style={styles.metaItem}>
                                <Ionicons name="help-circle-outline" size={14} color={COLORS.text.secondary} />
                                <Text style={styles.metaText}>{section.questionCount} Soal</Text>
                              </View>
                              <View style={styles.metaItem}>
                                <Ionicons name="time-outline" size={14} color={COLORS.text.secondary} />
                                <Text style={styles.metaText}>{section.duration} Menit</Text>
                              </View>
                            </View>
                          </View>
                        </View>
                        <View style={styles.subsections}>
                          {section.subsections.map((sub, subIndex) => (
                              <View key={subIndex} style={styles.subsectionItem}>
                                <View style={styles.subsectionDot} />
                                <Text style={styles.subsectionText}>
                                  {sub.name} ({sub.questions} soal)
                                </Text>
                              </View>
                          ))}
                        </View>
                      </View>
                  ))}
                </View>

                {/* Rules */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Peraturan Tryout</Text>
                  <View style={styles.rulesCard}>
                    <View style={styles.ruleItem}>
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                      <Text style={styles.ruleText}>
                        Tryout berlangsung selama {totalDuration} menit tanpa jeda
                      </Text>
                    </View>
                    <View style={styles.ruleItem}>
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                      <Text style={styles.ruleText}>
                        Setiap soal memiliki nilai yang sama
                      </Text>
                    </View>
                    <View style={styles.ruleItem}>
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                      <Text style={styles.ruleText}>
                        Tidak ada pengurangan nilai untuk jawaban salah
                      </Text>
                    </View>
                    <View style={styles.ruleItem}>
                      <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                      <Text style={styles.ruleText}>
                        Hasil dan pembahasan tersedia setelah tryout selesai
                      </Text>
                    </View>
                    <View style={styles.ruleItem}>
                      <Ionicons name="alert-circle" size={20} color={COLORS.warning} />
                      <Text style={styles.ruleText}>
                        Pastikan koneksi internet stabil selama mengerjakan
                      </Text>
                    </View>
                  </View>
                </View>
              </>
          )}

          {activeTab === 'leaderboard' && (
              <View style={styles.section}>
                <View style={styles.leaderboardHeader}>
                  <Text style={styles.sectionTitle}>Top Performers</Text>
                  <TouchableOpacity style={styles.filterButton}>
                    <MaterialIcons name="filter-list" size={20} color={COLORS.primary} />
                    <Text style={styles.filterText}>Filter</Text>
                  </TouchableOpacity>
                </View>

                {leaderboard.map((entry) => (
                    <View
                        key={entry.rank}
                        style={[
                          styles.leaderboardCard,
                          entry.isCurrentUser && styles.leaderboardCardHighlight
                        ]}
                    >
                      <View style={styles.rankBadge}>
                        {entry.rank <= 3 ? (
                            <MaterialIcons
                                name="emoji-events"
                                size={24}
                                color={entry.rank === 1 ? '#F59E0B' : entry.rank === 2 ? '#94A3B8' : '#CD7F32'}
                            />
                        ) : (
                            <Text style={styles.rankNumber}>#{entry.rank}</Text>
                        )}
                      </View>
                      <View style={[
                        styles.leaderboardAvatar,
                        entry.isCurrentUser && { backgroundColor: COLORS.primary }
                      ]}>
                        <Text style={styles.avatarText}>{entry.avatar}</Text>
                      </View>
                      <View style={styles.leaderboardInfo}>
                        <Text style={[
                          styles.leaderboardName,
                          entry.isCurrentUser && styles.leaderboardNameHighlight
                        ]}>
                          {entry.name}
                        </Text>
                        <Text style={styles.leaderboardTime}>{entry.time}</Text>
                      </View>
                      <View style={styles.leaderboardScore}>
                        <Text style={[
                          styles.scoreValue,
                          entry.isCurrentUser && { color: COLORS.primary }
                        ]}>
                          {entry.score}
                        </Text>
                        <Text style={styles.scoreLabel}>Skor IRT</Text>
                      </View>
                    </View>
                ))}

                <TouchableOpacity style={styles.loadMoreButton}>
                  <Text style={styles.loadMoreText}>Lihat Lebih Banyak</Text>
                  <Ionicons name="chevron-down" size={20} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
          )}

          {activeTab === 'discussion' && (
              <View style={styles.section}>
                <View style={styles.emptyState}>
                  <Ionicons name="chatbubbles-outline" size={64} color={COLORS.gray[300]} />
                  <Text style={styles.emptyTitle}>Forum Diskusi</Text>
                  <Text style={styles.emptyText}>
                    Diskusi akan dibuka setelah tryout selesai
                  </Text>
                </View>
              </View>
          )}

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomCTA}>
          <View style={styles.ctaInfo}>
            <Text style={styles.ctaLabel}>Total Soal</Text>
            <Text style={styles.ctaValue}>{totalQuestions} Soal • {totalDuration} Menit</Text>
          </View>
          <TouchableOpacity
              style={[styles.ctaButton, { backgroundColor: statusInfo.buttonColor }]}
              onPress={() => {
                if (statusInfo.canStart) {
                  setShowStartModal(true);
                } else if (tryout.status === 'completed') {
                  // Navigate to results/discussion
                  Alert.alert('Pembahasan', 'Fitur pembahasan akan segera tersedia');
                } else {
                  // Register for upcoming tryout
                  Alert.alert('Pendaftaran', 'Kamu akan didaftarkan untuk tryout ini');
                }
              }}
          >
            <Text style={styles.ctaButtonText}>{statusInfo.buttonText}</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        {/* Start Confirmation Modal */}
        <Modal visible={showStartModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalIconContainer}>
                <Ionicons name="timer" size={48} color={COLORS.primary} />
              </View>
              <Text style={styles.modalTitle}>Siap Memulai Tryout?</Text>
              <Text style={styles.modalText}>
                Tryout akan berlangsung selama {totalDuration} menit. Pastikan koneksi internet kamu stabil dan kondisi siap untuk mengerjakan.
              </Text>
              <View style={styles.modalChecklist}>
                <View style={styles.checklistItem}>
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                  <Text style={styles.checklistText}>Koneksi internet stabil</Text>
                </View>
                <View style={styles.checklistItem}>
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                  <Text style={styles.checklistText}>Waktu luang {totalDuration} menit</Text>
                </View>
                <View style={styles.checklistItem}>
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                  <Text style={styles.checklistText}>Tempat tenang untuk fokus</Text>
                </View>
              </View>
              <View style={styles.modalActions}>
                <TouchableOpacity
                    style={styles.modalButtonCancel}
                    onPress={() => setShowStartModal(false)}
                >
                  <Text style={styles.modalButtonCancelText}>Nanti Saja</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.modalButtonConfirm}
                    onPress={() => {
                      setShowStartModal(false);
                      // Navigate to TryoutPlayScreen
                      navigation.navigate('TryoutPlay' as never, {
                        tryoutId: tryout.id
                      });
                    }}
                >
                  <Text style={styles.modalButtonConfirmText}>Mulai Sekarang</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.lg,
    paddingTop: 50,
    paddingBottom: SIZES.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: SIZES.sm,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 6,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SIZES.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  tab: {
    marginRight: SIZES.xl,
    paddingVertical: SIZES.lg,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.primary,
  },
  content: {
    flex: 1,
  },
  quickInfoCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 16,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: SIZES.lg,
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTextContainer: {
    marginLeft: SIZES.md,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  section: {
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xxl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.lg,
  },
  statsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    flexDirection: 'row',
    ...SHADOWS.small,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: SIZES.sm,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: COLORS.gray[200],
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.lg,
  },
  sectionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  sectionEmoji: {
    fontSize: 24,
  },
  sectionInfo: {
    flex: 1,
  },
  sectionName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.sm,
  },
  sectionMeta: {
    flexDirection: 'row',
    gap: SIZES.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginLeft: 4,
  },
  subsections: {
    paddingLeft: SIZES.sm,
  },
  subsectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  subsectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gray[400],
    marginRight: SIZES.md,
  },
  subsectionText: {
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  rulesCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.lg,
  },
  ruleText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text.primary,
    lineHeight: 20,
    marginLeft: SIZES.md,
  },
  leaderboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.sm,
    borderRadius: 8,
    backgroundColor: COLORS.primary + '20',
  },
  filterText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 4,
  },
  leaderboardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  leaderboardCardHighlight: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '05',
  },
  rankBadge: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
  },
  leaderboardAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  leaderboardNameHighlight: {
    color: COLORS.primary,
  },
  leaderboardTime: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  leaderboardScore: {
    alignItems: 'flex-end',
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 2,
  },
  scoreLabel: {
    fontSize: 10,
    color: COLORS.text.secondary,
  },
  loadMoreButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    marginTop: SIZES.md,
    ...SHADOWS.small,
  },
  loadMoreText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginRight: SIZES.sm,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: SIZES.lg,
    marginBottom: SIZES.sm,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  bottomCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
    ...SHADOWS.medium,
  },
  ctaInfo: {
    flex: 1,
  },
  ctaLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  ctaValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    marginLeft: SIZES.lg,
  },
  ctaButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
    marginRight: SIZES.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.xl,
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SIZES.xxl,
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.xl,
  },
  modalChecklist: {
    width: '100%',
    marginBottom: SIZES.xxl,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  checklistText: {
    fontSize: 14,
    color: COLORS.text.primary,
    marginLeft: SIZES.md,
  },
  modalActions: {
    flexDirection: 'row',
    gap: SIZES.md,
    width: '100%',
  },
  modalButtonCancel: {
    flex: 1,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
    alignItems: 'center',
  },
  modalButtonCancelText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  modalButtonConfirm: {
    flex: 1,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  modalButtonConfirmText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default TryoutContentScreen;