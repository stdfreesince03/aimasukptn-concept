// src/screens/LatSoalScreen.tsx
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
import { TOPICS } from '../data/mockData';

const LatSoalScreen = () => {
  const navigation = useNavigation();

  const modes = [
    {
      id: 'learning',
      name: 'Mode Belajar',
      description: 'Latihan dengan pembahasan langsung',
      icon: 'school',
      color: '#22C55E',
      recommended: true,
    },
    {
      id: 'exam',
      name: 'Mode Ujian',
      description: 'Simulasi ujian tanpa pembahasan',
      icon: 'timer',
      color: '#F97316',
      recommended: false,
    },
    {
      id: 'review',
      name: 'Review',
      description: 'Ulangi soal yang pernah salah',
      icon: 'refresh',
      color: '#3B82F6',
      recommended: false,
    },
  ];

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>Latihan Soal</Text>
            <Text style={styles.headerSubtitle}>Penalaran Umum</Text>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Mode Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pilih Mode Latihan</Text>

            {modes.map((mode) => (
                <TouchableOpacity
                    key={mode.id}
                    style={styles.modeCard}
                    onPress={() => navigation.navigate('LatSoalPlay' as never, { topicId: 'topic-1', mode: mode.id })}
                >
                  {mode.recommended && (
                      <View style={styles.recommendedBadge}>
                        <Ionicons name="star" size={12} color="#F59E0B" />
                        <Text style={styles.recommendedText}>Direkomendasikan</Text>
                      </View>
                  )}
                  <View style={styles.modeContent}>
                    <View style={[styles.modeIcon, { backgroundColor: mode.color + '20' }]}>
                      <MaterialIcons name={mode.icon as any} size={28} color={mode.color} />
                    </View>
                    <View style={styles.modeTextContainer}>
                      <Text style={styles.modeName}>{mode.name}</Text>
                      <Text style={styles.modeDescription}>{mode.description}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                  </View>
                </TouchableOpacity>
            ))}
          </View>

          {/* Topics List */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Pilih Topik</Text>
              <TouchableOpacity>
                <Text style={styles.filterText}>Filter</Text>
              </TouchableOpacity>
            </View>

            {TOPICS.slice(0, 10).map((topic, index) => (
                <TouchableOpacity
                    key={topic.id}
                    style={styles.topicCard}
                    onPress={() => navigation.navigate('LatSoalPlay' as never, { topicId: topic.id, mode: 'learning' })}
                >
                  <View style={styles.topicNumber}>
                    <Text style={styles.topicNumberText}>{index + 1}</Text>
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
                        <Text style={styles.metaText}>{topic.estimatedTime} menit</Text>
                      </View>
                    </View>
                    {topic.progress && topic.progress > 0 && (
                        <View style={styles.topicProgress}>
                          <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${topic.progress}%` }]} />
                          </View>
                          <Text style={styles.progressText}>{topic.progress}%</Text>
                        </View>
                    )}
                  </View>
                  <View style={styles.topicStatus}>
                    {topic.status === 'completed' && (
                        <View style={styles.completedBadge}>
                          <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                        </View>
                    )}
                    {topic.status === 'locked' && (
                        <View style={styles.lockedBadge}>
                          <Ionicons name="lock-closed" size={20} color={COLORS.gray[400]} />
                        </View>
                    )}
                    {topic.status === 'new' && (
                        <View style={styles.newBadge}>
                          <Text style={styles.newBadgeText}>NEW</Text>
                        </View>
                    )}
                    {topic.status === 'in-progress' && (
                        <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                    )}
                  </View>
                </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Start Button */}
        <View style={styles.footer}>
          <TouchableOpacity
              style={styles.startButton}
              onPress={() => navigation.navigate('LatSoalPlay' as never, { topicId: 'topic-1', mode: 'learning' })}
          >
            <Text style={styles.startButtonText}>Mulai Latihan</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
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
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.lg,
  },
  filterText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  modeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
    position: 'relative',
  },
  recommendedBadge: {
    position: 'absolute',
    top: SIZES.md,
    right: SIZES.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: SIZES.sm,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 1,
  },
  recommendedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#F59E0B',
    marginLeft: 4,
  },
  modeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  modeTextContainer: {
    flex: 1,
  },
  modeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  modeDescription: {
    fontSize: 12,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    marginBottom: SIZES.md,
    ...SHADOWS.small,
  },
  topicNumber: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  topicNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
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
    gap: SIZES.md,
    marginBottom: SIZES.sm,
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
  topicProgress: {
    flexDirection: 'row',
    alignItems: 'center',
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
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
    width: 40,
    textAlign: 'right',
  },
  topicStatus: {
    marginLeft: SIZES.md,
  },
  completedBadge: {},
  lockedBadge: {},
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
  footer: {
    padding: SIZES.xl,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: SIZES.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: SIZES.sm,
  },
});

export default LatSoalScreen;