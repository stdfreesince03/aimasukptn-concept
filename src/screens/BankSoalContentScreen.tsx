// src/screens/BankSoalContentScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { TOPICS } from '../data/mockData';

const BankSoalContentScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { categoryId: string; filter: string; difficulty?: string };

  // Get page info based on what was clicked
  const getPageInfo = () => {
    if (params.filter === 'difficulty') {
      switch (params.difficulty) {
        case 'easy':
          return {
            title: 'Soal Mudah',
            subtitle: '420 soal dengan tingkat kesulitan mudah',
            icon: '😊',
            color: COLORS.success,
          };
        case 'medium':
          return {
            title: 'Soal Sedang',
            subtitle: '580 soal dengan tingkat kesulitan sedang',
            icon: '😐',
            color: COLORS.warning,
          };
        case 'hard':
          return {
            title: 'Soal Sulit',
            subtitle: '300 soal dengan tingkat kesulitan sulit',
            icon: '😰',
            color: COLORS.error,
          };
        default:
          return {
            title: 'Bank Soal',
            subtitle: 'Semua soal latihan',
            icon: '📝',
            color: COLORS.primary,
          };
      }
    } else if (params.filter === 'category') {
      switch (params.categoryId) {
        case 'tps':
          return {
            title: 'Tes Potensi Skolastik',
            subtitle: '850 Soal • 320 Selesai',
            icon: '🧠',
            color: '#F97316',
          };
        case 'tka-saintek':
          return {
            title: 'TKA Saintek',
            subtitle: '650 Soal • 180 Selesai',
            icon: '🔬',
            color: '#3B82F6',
          };
        case 'tka-soshum':
          return {
            title: 'TKA Soshum',
            subtitle: '600 Soal • 150 Selesai',
            icon: '📚',
            color: '#8B5CF6',
          };
        default:
          return {
            title: 'Bank Soal',
            subtitle: 'Semua kategori',
            icon: '📝',
            color: COLORS.primary,
          };
      }
    } else if (params.filter === 'subject') {
      // Per subject (from SUBJECTS data)
      const subjectMap: any = {
        'penalaran-umum': { title: 'Penalaran Umum', icon: '💡', color: '#F97316' },
        'pengetahuan-kuantitatif': { title: 'Pengetahuan Kuantitatif', icon: 'Σ', color: '#3B82F6' },
        'literasi-indonesia': { title: 'Literasi Indonesia', icon: '📖', color: '#22C55E' },
        'literasi-inggris': { title: 'Literasi Inggris', icon: '🌐', color: '#06B6D4' },
        'matematika': { title: 'Matematika', icon: '📐', color: '#8B5CF6' },
        'fisika': { title: 'Fisika', icon: '⚛️', color: '#0EA5E9' },
        'kimia': { title: 'Kimia', icon: '🧪', color: '#14B8A6' },
        'biologi': { title: 'Biologi', icon: '🧬', color: '#10B981' },
      };
      const subject = subjectMap[params.categoryId] || { title: 'Mata Pelajaran', icon: '📚', color: COLORS.primary };
      return {
        title: subject.title,
        subtitle: '120 soal tersedia',
        icon: subject.icon,
        color: subject.color,
      };
    }

    return {
      title: 'Bank Soal',
      subtitle: 'Kumpulan soal latihan',
      icon: '📝',
      color: COLORS.primary,
    };
  };

  const pageInfo = getPageInfo();

  // Stats
  const stats = {
    completed: 320,
    accuracy: 82,
    streak: 12,
  };

  // Filter topics based on selection
  const getFilteredTopics = () => {
    if (params.filter === 'difficulty') {
      // Filter by difficulty
      const difficultyMap: any = {
        'easy': 'mudah',
        'medium': 'sedang',
        'hard': 'sulit',
      };
      return TOPICS.filter(t => t.difficulty === difficultyMap[params.difficulty || 'easy']);
    } else if (params.filter === 'subject') {
      // Filter by subject
      return TOPICS.filter(t => t.subject === params.categoryId);
    } else {
      // For categories, return all topics (could be filtered further)
      return TOPICS;
    }
  };

  const filteredTopics = getFilteredTopics();

  // Group topics by subject for better organization
  const groupTopicsBySubject = () => {
    const groups: any = {};
    filteredTopics.forEach(topic => {
      if (!groups[topic.subject]) {
        groups[topic.subject] = [];
      }
      groups[topic.subject].push(topic);
    });
    return groups;
  };

  const topicGroups = groupTopicsBySubject();

  const subjectMeta: any = {
    'penalaran-umum': { name: 'Penalaran Umum', icon: '💡', color: '#F97316' },
    'pengetahuan-kuantitatif': { name: 'Pengetahuan Kuantitatif', icon: 'Σ', color: '#3B82F6' },
    'literasi-indonesia': { name: 'Literasi Indonesia', icon: '📖', color: '#22C55E' },
    'literasi-inggris': { name: 'Literasi Inggris', icon: '🌐', color: '#06B6D4' },
    'matematika': { name: 'Matematika', icon: '📐', color: '#8B5CF6' },
    'fisika': { name: 'Fisika', icon: '⚛️', color: '#0EA5E9' },
    'kimia': { name: 'Kimia', icon: '🧪', color: '#14B8A6' },
    'biologi': { name: 'Biologi', icon: '🧬', color: '#10B981' },
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />;
      case 'in-progress':
        return <View style={styles.progressIndicator} />;
      case 'locked':
        return <Ionicons name="lock-closed" size={20} color={COLORS.gray[400]} />;
      case 'new':
        return (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
        );
      default:
        return <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />;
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
            <View style={styles.headerTitleRow}>
              <Text style={styles.headerIcon}>{pageInfo.icon}</Text>
              <View style={styles.headerTextContainer}>
                <Text style={styles.headerTitle}>{pageInfo.title}</Text>
                <Text style={styles.headerSubtitle}>{pageInfo.subtitle}</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialIcons name="filter-list" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Stats Card */}
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: pageInfo.color }]}>{stats.completed}</Text>
              <Text style={styles.statLabel}>Soal Selesai</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: pageInfo.color }]}>{stats.accuracy}%</Text>
              <Text style={styles.statLabel}>Akurasi</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: pageInfo.color }]}>{stats.streak}</Text>
              <Text style={styles.statLabel}>Hari Beruntun</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity
                style={[styles.quickActionButton, { backgroundColor: pageInfo.color }]}
                onPress={() => navigation.navigate('LatSoalPlay' as never, {
                  topicId: 'random',
                  mode: 'learning'
                })}
            >
              <MaterialIcons name="shuffle" size={24} color={COLORS.white} />
              <Text style={styles.quickActionText}>Random 10 Soal</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.quickActionButton, styles.quickActionButtonSecondary]}
                onPress={() => navigation.navigate('LatSoalPlay' as never, {
                  topicId: 'review',
                  mode: 'review'
                })}
            >
              <MaterialIcons name="refresh" size={24} color={pageInfo.color} />
              <Text style={[styles.quickActionText, { color: pageInfo.color }]}>Review Salah</Text>
            </TouchableOpacity>
          </View>

          {/* Topics grouped by Subject */}
          {Object.keys(topicGroups).map((subjectKey, index) => {
            const subject = subjectMeta[subjectKey] || { name: subjectKey, icon: '📚', color: COLORS.primary };
            const topics = topicGroups[subjectKey];

            return (
                <View key={index} style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <View style={[styles.subjectIcon, { backgroundColor: subject.color + '20' }]}>
                      <Text style={styles.subjectEmoji}>{subject.icon}</Text>
                    </View>
                    <Text style={styles.sectionTitle}>{subject.name}</Text>
                    <Text style={styles.topicCount}>{topics.length} Topik</Text>
                  </View>

                  {topics.map((topic: any, topicIndex: number) => (
                      <TouchableOpacity
                          key={topic.id}
                          style={styles.topicCard}
                          onPress={() => navigation.navigate('LatSoalPlay' as never, {
                            topicId: topic.id,
                            mode: 'learning'
                          })}
                          disabled={topic.status === 'locked'}
                      >
                        <View style={styles.topicMain}>
                          <View style={[styles.topicIconContainer, { backgroundColor: subject.color + '20' }]}>
                            <Text style={[styles.topicIconText, { color: subject.color }]}>{topicIndex + 1}</Text>
                          </View>
                          <View style={styles.topicInfo}>
                            <Text style={styles.topicTitle}>{topic.title}</Text>
                            <View style={styles.topicMeta}>
                              <View style={styles.metaItem}>
                                <Ionicons name="help-circle-outline" size={14} color={COLORS.text.secondary} />
                                <Text style={styles.metaText}>{topic.questionCount} Soal</Text>
                              </View>
                              <View style={styles.metaItem}>
                                <Ionicons name="time-outline" size={14} color={COLORS.text.secondary} />
                                <Text style={styles.metaText}>{topic.estimatedTime} mnt</Text>
                              </View>
                              {topic.difficulty && (
                                  <View style={[styles.difficultyBadge, {
                                    backgroundColor: topic.difficulty === 'mudah' ? COLORS.success + '20' :
                                        topic.difficulty === 'sedang' ? COLORS.warning + '20' :
                                            COLORS.error + '20'
                                  }]}>
                                    <Text style={[styles.difficultyText, {
                                      color: topic.difficulty === 'mudah' ? COLORS.success :
                                          topic.difficulty === 'sedang' ? COLORS.warning :
                                              COLORS.error
                                    }]}>
                                      {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)}
                                    </Text>
                                  </View>
                              )}
                            </View>
                          </View>
                          <View style={styles.topicStatus}>
                            {getStatusIcon(topic.status)}
                          </View>
                        </View>

                        {topic.progress !== undefined && topic.progress > 0 && (
                            <View style={styles.topicProgress}>
                              <View style={styles.progressBar}>
                                <View
                                    style={[
                                      styles.progressFill,
                                      { width: `${topic.progress}%`, backgroundColor: subject.color }
                                    ]}
                                />
                              </View>
                              <Text style={[styles.progressText, { color: subject.color }]}>
                                {topic.progress}%
                              </Text>
                            </View>
                        )}
                      </TouchableOpacity>
                  ))}
                </View>
            );
          })}

          {filteredTopics.length === 0 && (
              <View style={styles.emptyState}>
                <Ionicons name="document-text-outline" size={64} color={COLORS.gray[300]} />
                <Text style={styles.emptyText}>Belum ada soal tersedia</Text>
              </View>
          )}

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Floating Start Button */}
        <View style={styles.floatingButtonContainer}>
          <TouchableOpacity
              style={[styles.floatingButton, { backgroundColor: pageInfo.color }]}
              onPress={() => navigation.navigate('LatSoalPlay' as never, {
                topicId: filteredTopics[0]?.id || 'random',
                mode: 'learning'
              })}
          >
            <Ionicons name="play" size={24} color={COLORS.white} />
            <Text style={styles.floatingButtonText}>Mulai Latihan</Text>
          </TouchableOpacity>
        </View>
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
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 32,
    marginRight: SIZES.md,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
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
    flexDirection: 'row',
    ...SHADOWS.medium,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.gray[200],
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    gap: SIZES.md,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: SIZES.md,
    gap: SIZES.sm,
  },
  quickActionButtonSecondary: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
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
  subjectIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.sm,
  },
  subjectEmoji: {
    fontSize: 18,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  topicCount: {
    fontSize: 14,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  topicCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  topicMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topicIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  topicIconText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.sm,
  },
  topicMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SIZES.sm,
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
  difficultyBadge: {
    paddingHorizontal: SIZES.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  topicStatus: {
    marginLeft: SIZES.md,
  },
  progressIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: COLORS.warning,
    borderRightColor: 'transparent',
  },
  newBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  topicProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SIZES.md,
    gap: SIZES.sm,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'right',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.text.secondary,
    marginTop: SIZES.lg,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  floatingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    paddingVertical: SIZES.lg,
    gap: SIZES.sm,
    ...SHADOWS.medium,
  },
  floatingButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default BankSoalContentScreen;