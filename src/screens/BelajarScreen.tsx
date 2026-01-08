// src/screens/BelajarScreen.tsx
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
import { SUBJECTS } from '../data/mockData';

const BelajarScreen = () => {
  const navigation = useNavigation();

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Belajar</Text>
            <Text style={styles.headerSubtitle}>Lanjutkan progres belajarmu hari ini</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Last Accessed */}
          <View style={[styles.section]}>
            <View style={styles.sectionHeader}>
              <Ionicons name="time" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Terakhir Diakses</Text>
              <Text style={styles.badge}>80% Selesai</Text>
            </View>

            <TouchableOpacity style={styles.lastAccessedCard}>
              <View style={styles.lastAccessedContent}>
                <View style={[styles.subjectIcon, { backgroundColor: '#FFF7ED' }]}>
                  <MaterialIcons name="functions" size={24} color="#F97316" />
                </View>
                <View style={styles.lastAccessedInfo}>
                  <Text style={styles.lastAccessedSubject}>Penalaran Umum</Text>
                  <Text style={styles.lastAccessedTopic}>Bab 3: Logika Matematika Lanjutan</Text>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: '80%' }]} />
                  </View>
                </View>
              </View>
              <TouchableOpacity style={styles.continueButton}>
                <Text style={styles.continueButtonText}>Lanjutkan Belajar</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
              </TouchableOpacity>
            </TouchableOpacity>
          </View>

          {/* Main Menu */}
          <View style={[styles.section,{flexDirection:"row",justifyContent:"space-between", marginBottom: SIZES.md}]}>
            <Text style={styles.sectionTitleLarge}>Materi SNBT 2026</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mainMenu}>
            <TouchableOpacity
                style={styles.menuCard}
                onPress={() => navigation.navigate('Materi' as never)}
            >
              <View style={[styles.menuIcon, { backgroundColor: '#FFF7ED' }]}>
                <Ionicons name="book" size={28} color="#F97316" />
              </View>
              <Text style={styles.menuTitle}>Materi</Text>
              <Text style={styles.menuSubtitle}>12 Bab • 45 Video</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.menuCard}
                onPress={() => navigation.navigate('BankSoal' as never)}
            >
              <View style={[styles.menuIcon, { backgroundColor: '#EFF6FF' }]}>
                <MaterialIcons name="quiz" size={28} color="#3B82F6" />
              </View>
              <Text style={styles.menuTitle}>Bank Soal</Text>
              <Text style={styles.menuSubtitle}>500+ Soal Latihan</Text>
            </TouchableOpacity>
          </View>

          {/* Subject Categories */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="category" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Kategori Materi</Text>
            </View>

            {SUBJECTS.map((subject) => (
                <TouchableOpacity
                    key={subject.id}
                    style={styles.subjectCard}
                    onPress={() => navigation.navigate('MateriContent' as never, { subjectId: subject.id })}
                >
                  <View style={[styles.subjectCardIcon, { backgroundColor: subject.color + '20' }]}>
                    <Text style={styles.subjectEmoji}>{subject.icon}</Text>
                  </View>
                  <View style={styles.subjectCardInfo}>
                    <Text style={styles.subjectCardTitle}>{subject.name}</Text>
                    <Text style={styles.subjectCardMeta}>
                      {subject.moduleCount} Modul • {subject.videoCount} Video
                    </Text>
                    <View style={styles.progressBar}>
                      <View style={[styles.progressFill, { width: `${subject.progress}%`, backgroundColor: subject.color }]} />
                    </View>
                  </View>
                  <View style={styles.subjectCardProgress}>
                    <Text style={[styles.progressText, { color: subject.color }]}>{subject.progress}%</Text>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                  </View>
                </TouchableOpacity>
            ))}
          </View>

          {/* Practice Modes */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="emoji-events" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Latihan Mandiri</Text>
            </View>

            <TouchableOpacity
                style={styles.practiceCard}
                onPress={() => navigation.navigate('LatSoal' as never)}
            >
              <View style={[styles.practiceIcon, { backgroundColor: '#F0FDF4' }]}>
                <MaterialIcons name="school" size={24} color="#22C55E" />
              </View>
              <View style={styles.practiceInfo}>
                <Text style={styles.practiceTitle}>Bank Soal TKA Saintek</Text>
                <Text style={styles.practiceMeta}>500+ Soal Latihan</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.practiceCard}>
              <View style={[styles.practiceIcon, { backgroundColor: '#FEF3C7' }]}>
                <MaterialIcons name="psychology" size={24} color="#F59E0B" />
              </View>
              <View style={styles.practiceInfo}>
                <Text style={styles.practiceTitle}>Bank Soal TKA Soshum</Text>
                <Text style={styles.practiceMeta}>450+ Soal Latihan</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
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
  searchButton: {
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
  sectionTitleLarge: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  badge: {
    backgroundColor: COLORS.success + '20',
    color: COLORS.success,
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  lastAccessedCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.medium,
  },
  lastAccessedContent: {
    flexDirection: 'row',
    marginBottom: SIZES.lg,
  },
  subjectIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  lastAccessedInfo: {
    flex: 1,
  },
  lastAccessedSubject: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  lastAccessedTopic: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  continueButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: SIZES.sm,
  },
  mainMenu: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    gap: SIZES.md,
  },
  menuCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  menuIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  subjectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  subjectCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  subjectEmoji: {
    fontSize: 24,
  },
  subjectCardInfo: {
    flex: 1,
  },
  subjectCardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  subjectCardMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  subjectCardProgress: {
    alignItems: 'flex-end',
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  practiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  practiceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  practiceInfo: {
    flex: 1,
  },
  practiceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  practiceMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
});

export default BelajarScreen;