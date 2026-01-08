// src/screens/TryoutResultScreen.tsx
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const TryoutResultScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { tryoutId } = route.params as { tryoutId: string };

    // Mock result data
    const result = {
        totalScore: 725,
        maxScore: 1000,
        rank: 127,
        totalParticipants: 12847,
        percentile: 95,
        correctAnswers: 87,
        wrongAnswers: 18,
        unansweredQuestions: 5,
        totalQuestions: 110,
        accuracy: 79,
        timeSpent: '2h 28m',
        sections: [
            {
                id: 'tps',
                name: 'Tes Potensi Skolastik',
                icon: '🧠',
                color: '#F97316',
                score: 285,
                maxScore: 350,
                correct: 28,
                wrong: 5,
                unanswered: 2,
                total: 35,
                accuracy: 82,
            },
            {
                id: 'literasi',
                name: 'Literasi Bahasa',
                icon: '📖',
                color: '#22C55E',
                score: 240,
                maxScore: 300,
                correct: 24,
                wrong: 4,
                unanswered: 2,
                total: 30,
                accuracy: 80,
            },
            {
                id: 'tka',
                name: 'Tes Kemampuan Akademik',
                icon: '🔬',
                color: '#3B82F6',
                score: 200,
                maxScore: 350,
                correct: 35,
                wrong: 9,
                unanswered: 1,
                total: 45,
                accuracy: 76,
            },
        ],
    };

    const getPerformanceLevel = (accuracy: number) => {
        if (accuracy >= 85) return { text: 'Sangat Baik', color: COLORS.success };
        if (accuracy >= 70) return { text: 'Baik', color: COLORS.info };
        if (accuracy >= 60) return { text: 'Cukup', color: COLORS.warning };
        return { text: 'Perlu Ditingkatkan', color: COLORS.error };
    };

    const performance = getPerformanceLevel(result.accuracy);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => {
                        // Go back to TryoutScreen (skip TryoutContent)
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Main' }],
                        });
                    }}
                    style={styles.closeButton}
                >
                    <Ionicons name="close" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Hasil Tryout</Text>
                <TouchableOpacity style={styles.shareButton}>
                    <Ionicons name="share-social-outline" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Score Card */}
                <View style={styles.scoreCard}>
                    <View style={styles.scoreHeader}>
                        <View style={styles.rankBadge}>
                            <MaterialIcons name="emoji-events" size={32} color="#F59E0B" />
                            <Text style={styles.rankText}>Peringkat #{result.rank}</Text>
                            <Text style={styles.rankSubtext}>dari {result.totalParticipants.toLocaleString()} peserta</Text>
                        </View>
                    </View>

                    <View style={styles.scoreMain}>
                        <Text style={styles.scoreLabel}>Skor IRT</Text>
                        <Text style={styles.scoreValue}>{result.totalScore}</Text>
                        <View style={styles.scoreBar}>
                            <View
                                style={[
                                    styles.scoreBarFill,
                                    { width: `${(result.totalScore / result.maxScore) * 100}%` }
                                ]}
                            />
                        </View>
                        <Text style={styles.scoreMaxText}>dari {result.maxScore}</Text>
                    </View>

                    <View style={styles.percentileBadge}>
                        <Text style={styles.percentileText}>Top {100 - result.percentile}%</Text>
                        <Text style={styles.percentileSubtext}>Kamu lebih baik dari {result.percentile}% peserta</Text>
                    </View>
                </View>

                {/* Quick Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <View style={[styles.statIcon, { backgroundColor: COLORS.success + '20' }]}>
                            <Ionicons name="checkmark-circle" size={28} color={COLORS.success} />
                        </View>
                        <Text style={styles.statValue}>{result.correctAnswers}</Text>
                        <Text style={styles.statLabel}>Benar</Text>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIcon, { backgroundColor: COLORS.error + '20' }]}>
                            <Ionicons name="close-circle" size={28} color={COLORS.error} />
                        </View>
                        <Text style={styles.statValue}>{result.wrongAnswers}</Text>
                        <Text style={styles.statLabel}>Salah</Text>
                    </View>
                    <View style={styles.statCard}>
                        <View style={[styles.statIcon, { backgroundColor: COLORS.gray[200] }]}>
                            <Ionicons name="remove-circle" size={28} color={COLORS.gray[500]} />
                        </View>
                        <Text style={styles.statValue}>{result.unansweredQuestions}</Text>
                        <Text style={styles.statLabel}>Kosong</Text>
                    </View>
                </View>

                {/* Performance Overview */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Performa Kamu</Text>
                    <View style={styles.performanceCard}>
                        <View style={styles.performanceHeader}>
                            <View style={[styles.performanceBadge, { backgroundColor: performance.color + '20' }]}>
                                <Text style={[styles.performanceBadgeText, { color: performance.color }]}>
                                    {performance.text}
                                </Text>
                            </View>
                            <Text style={styles.accuracyText}>{result.accuracy}% Akurasi</Text>
                        </View>
                        <View style={styles.performanceStats}>
                            <View style={styles.performanceStatItem}>
                                <Ionicons name="time-outline" size={20} color={COLORS.text.secondary} />
                                <Text style={styles.performanceStatText}>Waktu: {result.timeSpent}</Text>
                            </View>
                            <View style={styles.performanceStatItem}>
                                <Ionicons name="speedometer-outline" size={20} color={COLORS.text.secondary} />
                                <Text style={styles.performanceStatText}>
                                    Rata-rata: {Math.round(150 / 110)} mnt/soal
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Section Breakdown */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Analisis Per Bagian</Text>
                    {result.sections.map((section) => (
                        <View key={section.id} style={styles.sectionCard}>
                            <View style={styles.sectionCardHeader}>
                                <View style={[styles.sectionIconContainer, { backgroundColor: section.color + '20' }]}>
                                    <Text style={styles.sectionEmoji}>{section.icon}</Text>
                                </View>
                                <View style={styles.sectionCardInfo}>
                                    <Text style={styles.sectionCardName}>{section.name}</Text>
                                    <Text style={styles.sectionCardMeta}>
                                        {section.correct} benar • {section.wrong} salah • {section.unanswered} kosong
                                    </Text>
                                </View>
                                <View style={styles.sectionCardScore}>
                                    <Text style={[styles.sectionScoreValue, { color: section.color }]}>
                                        {section.score}
                                    </Text>
                                    <Text style={styles.sectionScoreMax}>/{section.maxScore}</Text>
                                </View>
                            </View>

                            <View style={styles.sectionProgressBar}>
                                <View
                                    style={[
                                        styles.sectionProgressFill,
                                        {
                                            width: `${(section.score / section.maxScore) * 100}%`,
                                            backgroundColor: section.color
                                        }
                                    ]}
                                />
                            </View>

                            <View style={styles.sectionStats}>
                                <View style={styles.sectionStatItem}>
                                    <Text style={styles.sectionStatLabel}>Akurasi</Text>
                                    <Text style={[styles.sectionStatValue, { color: section.color }]}>
                                        {section.accuracy}%
                                    </Text>
                                </View>
                                <View style={styles.sectionStatItem}>
                                    <Text style={styles.sectionStatLabel}>Soal Dijawab</Text>
                                    <Text style={styles.sectionStatValue}>
                                        {section.total - section.unanswered}/{section.total}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Recommendations */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rekomendasi</Text>
                    <View style={styles.recommendationCard}>
                        <Ionicons name="bulb" size={24} color={COLORS.warning} />
                        <View style={styles.recommendationContent}>
                            <Text style={styles.recommendationTitle}>Tips Meningkatkan Skor</Text>
                            <Text style={styles.recommendationText}>
                                Fokus lebih banyak pada bagian TKA dan tingkatkan kecepatan mengerjakan soal Literasi Bahasa.
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
                <TouchableOpacity
                    style={styles.actionButtonSecondary}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.actionButtonSecondaryText}>Kembali</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.actionButtonPrimary}
                    onPress={() => navigation.navigate('TryoutPembahasan' as never, {
                        tryoutId,
                        result
                    })}
                >
                    <MaterialIcons name="school" size={20} color={COLORS.white} />
                    <Text style={styles.actionButtonPrimaryText}>Lihat Pembahasan</Text>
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
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.lg,
        paddingTop: 50,
        paddingBottom: SIZES.lg,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray[200],
    },
    closeButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text.primary,
    },
    shareButton: {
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
    scoreCard: {
        backgroundColor: COLORS.primary,
        marginHorizontal: SIZES.xl,
        marginTop: SIZES.xl,
        borderRadius: 20,
        padding: SIZES.xxl,
        ...SHADOWS.large,
    },
    scoreHeader: {
        alignItems: 'center',
        marginBottom: SIZES.xl,
    },
    rankBadge: {
        alignItems: 'center',
    },
    rankText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.white,
        marginTop: SIZES.sm,
    },
    rankSubtext: {
        fontSize: 12,
        color: COLORS.white,
        opacity: 0.8,
        marginTop: 4,
    },
    scoreMain: {
        alignItems: 'center',
        marginBottom: SIZES.xl,
    },
    scoreLabel: {
        fontSize: 14,
        color: COLORS.white,
        opacity: 0.9,
        marginBottom: SIZES.sm,
    },
    scoreValue: {
        fontSize: 64,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: SIZES.md,
    },
    scoreBar: {
        width: '100%',
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: SIZES.sm,
    },
    scoreBarFill: {
        height: '100%',
        backgroundColor: COLORS.white,
        borderRadius: 4,
    },
    scoreMaxText: {
        fontSize: 14,
        color: COLORS.white,
        opacity: 0.8,
    },
    percentileBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 12,
        padding: SIZES.lg,
        alignItems: 'center',
    },
    percentileText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 4,
    },
    percentileSubtext: {
        fontSize: 12,
        color: COLORS.white,
        opacity: 0.9,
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
    statIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.md,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.text.secondary,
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
    performanceCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: SIZES.xl,
        ...SHADOWS.small,
    },
    performanceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    performanceBadge: {
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.sm,
        borderRadius: 20,
    },
    performanceBadgeText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    accuracyText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text.primary,
    },
    performanceStats: {
        gap: SIZES.md,
    },
    performanceStatItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    performanceStatText: {
        fontSize: 14,
        color: COLORS.text.secondary,
        marginLeft: SIZES.md,
    },
    sectionCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: SIZES.lg,
        marginBottom: SIZES.md,
        ...SHADOWS.small,
    },
    sectionCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    sectionIconContainer: {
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
    sectionCardInfo: {
        flex: 1,
    },
    sectionCardName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: 4,
    },
    sectionCardMeta: {
        fontSize: 12,
        color: COLORS.text.secondary,
    },
    sectionCardScore: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    sectionScoreValue: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    sectionScoreMax: {
        fontSize: 14,
        color: COLORS.text.secondary,
        fontWeight: 'bold',
    },
    sectionProgressBar: {
        height: 8,
        backgroundColor: COLORS.gray[200],
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: SIZES.lg,
    },
    sectionProgressFill: {
        height: '100%',
        borderRadius: 4,
    },
    sectionStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    sectionStatItem: {
        alignItems: 'center',
    },
    sectionStatLabel: {
        fontSize: 12,
        color: COLORS.text.secondary,
        marginBottom: 4,
    },
    sectionStatValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text.primary,
    },
    recommendationCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.warning + '10',
        borderRadius: 16,
        padding: SIZES.lg,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.warning,
    },
    recommendationContent: {
        flex: 1,
        marginLeft: SIZES.md,
    },
    recommendationTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: 4,
    },
    recommendationText: {
        fontSize: 13,
        color: COLORS.text.secondary,
        lineHeight: 20,
    },
    bottomActions: {
        flexDirection: 'row',
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.lg,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.gray[200],
        gap: SIZES.md,
        ...SHADOWS.medium,
    },
    actionButtonSecondary: {
        flex: 1,
        paddingVertical: SIZES.lg,
        borderRadius: 14,
        backgroundColor: COLORS.gray[100],
        alignItems: 'center',
    },
    actionButtonSecondaryText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text.primary,
    },
    actionButtonPrimary: {
        flex: 2,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: SIZES.lg,
        borderRadius: 14,
        backgroundColor: COLORS.primary,
        gap: SIZES.sm,
    },
    actionButtonPrimaryText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.white,
    },
});

export default TryoutResultScreen;