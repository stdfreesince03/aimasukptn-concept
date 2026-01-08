import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { TRYOUTS } from '../data/mockData';

const TryoutScreen = () => {
  const navigation = useNavigation();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'registered': return COLORS.success;
      case 'upcoming': return COLORS.info;
      case 'ongoing': return COLORS.warning;
      case 'completed': return COLORS.success;
      default: return COLORS.gray[400];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'registered': return 'Sudah Terdaftar';
      case 'upcoming': return 'Akan Datang';
      case 'ongoing': return 'Sedang Berlangsung';
      case 'completed': return 'Selesai';
      default: return status;
    }
  };

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>Tryout SNBT</Text>
            <Text style={styles.headerSubtitle}>Uji kemampuanmu dengan tryout</Text>
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialIcons name="filter-list" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Stats Card */}
          <View style={styles.statsCard}>
            <View style={styles.statsHeader}>
              <Ionicons name="trophy" size={24} color={COLORS.primary} />
              <Text style={styles.statsTitle}>Statistik Tryout</Text>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Tryout Diikuti</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>645</Text>
                <Text style={styles.statLabel}>Rata-rata Skor</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>Top 5%</Text>
                <Text style={styles.statLabel}>Peringkat</Text>
              </View>
            </View>
          </View>

          {/* Filter Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity style={[styles.tab, styles.tabActive]}>
              <Text style={[styles.tabText, styles.tabTextActive]}>Semua (28)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Berlangsung (1)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Akan Datang</Text>
            </TouchableOpacity>
          </View>

          {/* Tryout List */}
          <View style={styles.section}>
            {TRYOUTS.map((tryout, index) => (
                <TouchableOpacity
                    key={tryout.id}
                    style={styles.tryoutCard}
                    onPress={() => navigation.navigate('TryoutContent' as never, { tryoutId: tryout.id })}
                >
                  {/* Status Badge */}
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(tryout.status) + '20' }]}>
                    <View style={[styles.statusDot, { backgroundColor: getStatusColor(tryout.status) }]} />
                    <Text style={[styles.statusText, { color: getStatusColor(tryout.status) }]}>
                      {getStatusText(tryout.status)}
                    </Text>
                  </View>

                  {/* Tryout Info */}
                  <View style={styles.tryoutHeader}>
                    <View style={styles.tryoutNumber}>
                      <Text style={styles.tryoutNumberText}>#{index + 1}</Text>
                    </View>
                    <View style={styles.tryoutTitleContainer}>
                      <Text style={styles.tryoutTitle}>{tryout.title}</Text>
                      <Text style={styles.tryoutSubtitle}>
                        Asah kemampuanmu dengan soal-soal prediksi terbaru.
                      </Text>
                    </View>
                  </View>

                  {/* Tryout Details */}
                  <View style={styles.tryoutDetails}>
                    <View style={styles.detailItem}>
                      <Ionicons name="calendar-outline" size={16} color={COLORS.text.secondary} />
                      <Text style={styles.detailText}>{tryout.date}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Ionicons name="time-outline" size={16} color={COLORS.text.secondary} />
                      <Text style={styles.detailText}>{tryout.startTime} - {tryout.endTime} WIB</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <MaterialIcons name={tryout.isOnline ? "wifi" : "place"} size={16} color={COLORS.text.secondary} />
                      <Text style={styles.detailText}>{tryout.isOnline ? 'Online' : 'Offline'}</Text>
                    </View>
                  </View>

                  {/* Action Button */}
                  {tryout.status === 'completed' ? (
                      <TouchableOpacity
                          style={styles.resultButton}
                          onPress={() => navigation.navigate('TryoutResult' as never, { tryoutId: tryout.id })}
                      >
                        <MaterialIcons name="assessment" size={18} color={COLORS.white} />
                        <Text style={styles.resultButtonText}>Lihat Pembahasan</Text>
                      </TouchableOpacity>
                  ) : tryout.status === 'registered' ? (
                      <TouchableOpacity
                          style={styles.startButton}
                          onPress={() => navigation.navigate('TryoutContent' as never, { tryoutId: tryout.id })}
                      >
                        <MaterialIcons name="play-arrow" size={20} color={COLORS.white} />
                        <Text style={styles.startButtonText}>Mulai Tryout</Text>
                      </TouchableOpacity>
                  ) : tryout.status === 'ongoing' ? (
                      <TouchableOpacity
                          style={styles.startButton}
                          onPress={() => navigation.navigate('TryoutContent' as never, { tryoutId: tryout.id })}
                      >
                        <Text style={styles.startButtonText}>Kerjakan Sekarang</Text>
                        <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
                      </TouchableOpacity>
                  ) : (
                      <TouchableOpacity
                          style={styles.registerButton}
                          onPress={() => navigation.navigate('TryoutContent' as never, { tryoutId: tryout.id })}
                      >
                        <Text style={styles.registerButtonText}>Lihat Detail</Text>
                      </TouchableOpacity>
                  )}
                </TouchableOpacity>
            ))}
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
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  statsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.medium,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginLeft: SIZES.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.gray[200],
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    gap: SIZES.sm,
  },
  tab: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.white,
  },
  section: {
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
  },
  tryoutCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SIZES.md,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: SIZES.md,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  tryoutHeader: {
    flexDirection: 'row',
    marginBottom: SIZES.lg,
  },
  tryoutNumber: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  tryoutNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  tryoutTitleContainer: {
    flex: 1,
  },
  tryoutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  tryoutSubtitle: {
    fontSize: 12,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
  tryoutDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.md,
    marginBottom: SIZES.lg,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginLeft: 6,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: SIZES.sm,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    alignItems: 'center',
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultButton: {
    backgroundColor: COLORS.success,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: SIZES.sm,
  },
});

export default TryoutScreen;