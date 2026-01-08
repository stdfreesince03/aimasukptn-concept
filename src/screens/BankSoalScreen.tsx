// src/screens/BankSoalScreen.tsx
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

const BankSoalScreen = () => {
  const navigation = useNavigation();

  const categories = [
    {
      id: 'tps',
      name: 'Tes Potensi Skolastik',
      icon: '🧠',
      color: '#F97316',
      questions: 850,
      completed: 320,
    },
    {
      id: 'tka-saintek',
      name: 'TKA Saintek',
      icon: '🔬',
      color: '#3B82F6',
      questions: 650,
      completed: 180,
    },
    {
      id: 'tka-soshum',
      name: 'TKA Soshum',
      icon: '📚',
      color: '#8B5CF6',
      questions: 600,
      completed: 150,
    },
  ];

  const difficulties = [
    { id: 'easy', name: 'Mudah', color: COLORS.success, count: 420 },
    { id: 'medium', name: 'Sedang', color: COLORS.warning, count: 580 },
    { id: 'hard', name: 'Sulit', color: COLORS.error, count: 300 },
  ];

  const practiceModes = [
    {
      id: 'quick',
      name: 'Quick Practice',
      description: '10 soal random • 15 menit',
      icon: 'flash-on',
      color: '#F97316',
    },
    {
      id: 'timed',
      name: 'Timed Challenge',
      description: '20 soal • Kompetisi waktu',
      icon: 'timer',
      color: '#3B82F6',
    },
    {
      id: 'review',
      name: 'Review Mistakes',
      description: 'Latih soal yang pernah salah',
      icon: 'school',
      color: '#22C55E',
    },
  ];

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bank Soal</Text>
          <TouchableOpacity style={styles.statsButton}>
            <MaterialIcons name="bar-chart" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Stats Card */}
          <View style={styles.statsCard}>
            <View style={styles.statsHeader}>
              <Ionicons name="trophy" size={24} color={COLORS.primary} />
              <Text style={styles.statsTitle}>Progress Latihan</Text>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>650</Text>
                <Text style={styles.statLabel}>Soal Selesai</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>82%</Text>
                <Text style={styles.statLabel}>Akurasi</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Hari Beruntun</Text>
              </View>
            </View>
          </View>

          {/* Filter by Difficulty */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="tune" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Tingkat Kesulitan</Text>
            </View>

            <View style={styles.difficultyRow}>
              {difficulties.map((diff) => (
                  <TouchableOpacity
                      key={diff.id}
                      style={styles.difficultyCard}
                      onPress={() => navigation.navigate('BankSoalContent' as never, {
                        categoryId: 'all',
                        filter: 'difficulty',
                        difficulty: diff.id
                      })}
                  >
                    <View style={[styles.difficultyIcon, { backgroundColor: diff.color + '20' }]}>
                      <MaterialIcons
                          name={diff.id === 'easy' ? 'sentiment-satisfied' : diff.id === 'medium' ? 'sentiment-neutral' : 'sentiment-dissatisfied'}
                          size={28}
                          color={diff.color}
                      />
                    </View>
                    <Text style={styles.difficultyName}>{diff.name}</Text>
                    <Text style={styles.difficultyCount}>{diff.count} Soal</Text>
                  </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Main Categories */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="category" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Kategori Utama</Text>
            </View>

            {categories.map((category) => (
                <TouchableOpacity
                    key={category.id}
                    style={styles.categoryCard}
                    onPress={() => navigation.navigate('BankSoalContent' as never, {
                      categoryId: category.id,
                      filter: 'category'
                    })}
                >
                  <View style={[styles.categoryIcon, { backgroundColor: category.color + '20' }]}>
                    <Text style={styles.categoryEmoji}>{category.icon}</Text>
                  </View>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.categoryMeta}>
                      {category.questions} Soal • {category.completed} Selesai
                    </Text>
                    <View style={styles.progressBar}>
                      <View
                          style={[
                            styles.progressFill,
                            {
                              width: `${(category.completed / category.questions) * 100}%`,
                              backgroundColor: category.color
                            }
                          ]}
                      />
                    </View>
                  </View>
                  <View style={styles.categoryAction}>
                    <Text style={[styles.progressPercent, { color: category.color }]}>
                      {Math.round((category.completed / category.questions) * 100)}%
                    </Text>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                  </View>
                </TouchableOpacity>
            ))}
          </View>

          {/* Subject Breakdown */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="grid" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Per Mata Pelajaran</Text>
            </View>

            <View style={styles.subjectGrid}>
              {SUBJECTS.map((subject) => (
                  <TouchableOpacity
                      key={subject.id}
                      style={styles.subjectGridItem}
                      onPress={() => navigation.navigate('BankSoalContent' as never, {
                        categoryId: subject.id,
                        filter: 'subject'
                      })}
                  >
                    <View style={[styles.subjectGridIcon, { backgroundColor: subject.color + '20' }]}>
                      <Text style={styles.subjectGridEmoji}>{subject.icon}</Text>
                    </View>
                    <Text style={styles.subjectGridName} numberOfLines={2}>{subject.name}</Text>
                    <Text style={styles.subjectGridCount}>120 Soal</Text>
                  </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Practice Modes */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MaterialIcons name="psychology" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Mode Latihan</Text>
            </View>

            {practiceModes.map((mode) => (
                <TouchableOpacity
                    key={mode.id}
                    style={styles.modeCard}
                    onPress={() => navigation.navigate('LatSoalPlay' as never, {
                      topicId: 'random',
                      mode: mode.id === 'quick' ? 'learning' : mode.id === 'timed' ? 'exam' : 'review'
                    })}
                >
                  <View style={[styles.modeIcon, { backgroundColor: mode.color + '20' }]}>
                    <MaterialIcons name={mode.icon as any} size={24} color={mode.color} />
                  </View>
                  <View style={styles.modeInfo}>
                    <Text style={styles.modeTitle}>{mode.name}</Text>
                    <Text style={styles.modeDescription}>{mode.description}</Text>
                  </View>
                  <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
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
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginLeft: SIZES.sm,
  },
  statsButton: {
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
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: SIZES.md,
  },
  difficultyCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  difficultyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  difficultyName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  difficultyCount: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  categoryMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  progressBar: {
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  categoryAction: {
    alignItems: 'flex-end',
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.md,
  },
  subjectGridItem: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  subjectGridIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  subjectGridEmoji: {
    fontSize: 28,
  },
  subjectGridName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: 4,
    height: 36,
  },
  subjectGridCount: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  modeIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  modeInfo: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  modeDescription: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
});

export default BankSoalScreen;