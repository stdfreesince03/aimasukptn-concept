// src/screens/TryoutPembahasanScreen.tsx
import React, { useState } from 'react';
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
import InlineAIChat from '../components/InlineAIChat';

const TryoutPembahasanScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { tryoutId, result } = route.params as any;

    const [currentSection, setCurrentSection] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [showInlineAI, setShowInlineAI] = useState(false);
    const [filterMode, setFilterMode] = useState<'all' | 'wrong' | 'correct' | 'unanswered'>('all');

    // Mock sections with questions
    const sections = [
        {
            id: 'tps',
            name: 'Tes Potensi Skolastik',
            shortName: 'TPS',
            icon: '🧠',
            color: '#F97316',
            questionCount: 35,
        },
        {
            id: 'literasi',
            name: 'Literasi Bahasa',
            shortName: 'Literasi',
            icon: '📖',
            color: '#22C55E',
            questionCount: 30,
        },
        {
            id: 'tka',
            name: 'Tes Kemampuan Akademik',
            shortName: 'TKA',
            icon: '🔬',
            color: '#3B82F6',
            questionCount: 45,
        },
    ];

    // Mock questions with answers
    const questions = [
        {
            id: 'q1',
            section: 'tps',
            number: 1,
            text: 'Jika semua A adalah B, dan semua B adalah C, maka dapat disimpulkan bahwa...',
            options: [
                'Semua A adalah C',
                'Semua C adalah A',
                'Beberapa A adalah C',
                'Tidak ada A yang C',
            ],
            correctAnswer: 0,
            userAnswer: 0,
            isCorrect: true,
            explanation: 'Berdasarkan silogisme transitif, jika A⊆B dan B⊆C, maka A⊆C. Ini adalah prinsip dasar logika matematika yang menyatakan bahwa jika semua anggota himpunan A adalah anggota himpunan B, dan semua anggota himpunan B adalah anggota himpunan C, maka dapat dipastikan bahwa semua anggota himpunan A juga merupakan anggota himpunan C.',
            keyPoints: [
                'Silogisme transitif adalah inferensi logis',
                'Konsep himpunan dan subset',
                'Hubungan inklusif antar himpunan',
            ],
            difficulty: 'Mudah',
            topic: 'Penalaran Logis',
        },
        {
            id: 'q2',
            section: 'tps',
            number: 2,
            text: 'Dalam suatu barisan aritmatika, suku ke-5 adalah 17 dan suku ke-8 adalah 26. Berapakah suku ke-12?',
            options: ['38', '40', '42', '44'],
            correctAnswer: 2,
            userAnswer: 1,
            isCorrect: false,
            explanation: 'Untuk menyelesaikan soal ini:\n\n1. Cari beda (b) dari barisan:\n   U₈ - U₅ = 3b\n   26 - 17 = 3b\n   b = 3\n\n2. Cari suku pertama (a):\n   U₅ = a + 4b\n   17 = a + 4(3)\n   a = 5\n\n3. Hitung U₁₂:\n   U₁₂ = a + 11b\n   U₁₂ = 5 + 11(3)\n   U₁₂ = 5 + 33\n   U₁₂ = 38\n\nJawaban yang benar adalah 38.',
            keyPoints: [
                'Rumus suku ke-n: Un = a + (n-1)b',
                'Mencari beda dari dua suku yang diketahui',
                'Substitusi untuk mencari suku pertama',
            ],
            difficulty: 'Sedang',
            topic: 'Barisan Aritmatika',
        },
        {
            id: 'q3',
            section: 'tps',
            number: 3,
            text: 'Manakah pasangan kata yang memiliki hubungan paling mirip dengan: DOKTER : RUMAH SAKIT',
            options: [
                'Guru : Sekolah',
                'Petani : Sawah',
                'Pilot : Pesawat',
                'Hakim : Pengadilan',
            ],
            correctAnswer: 3,
            userAnswer: null,
            isCorrect: false,
            explanation: 'Hubungan antara DOKTER dan RUMAH SAKIT adalah hubungan "profesi" dengan "tempat bekerja yang memiliki fungsi institusional".\n\nAnalisis pilihan:\n- Guru : Sekolah ✓ (mirip, tempat kerja institusional)\n- Petani : Sawah (tempat kerja, tapi bukan institusi)\n- Pilot : Pesawat (kendaraan, bukan tempat kerja)\n- Hakim : Pengadilan ✓✓ (paling tepat, institusi hukum seperti RS adalah institusi kesehatan)\n\nHakim : Pengadilan adalah jawaban paling tepat karena pengadilan adalah institusi resmi seperti rumah sakit, bukan sekadar tempat kerja.',
            keyPoints: [
                'Analogi profesi dengan institusi',
                'Membedakan tempat kerja dan institusi',
                'Mencari kesamaan hubungan yang paling kuat',
            ],
            difficulty: 'Sedang',
            topic: 'Analogi Verbal',
        },
    ];

    const currentSectionData = sections[currentSection];
    const currentQ = questions[currentQuestion % questions.length];

    const getFilteredQuestions = () => {
        switch (filterMode) {
            case 'wrong':
                return questions.filter(q => !q.isCorrect && q.userAnswer !== null);
            case 'correct':
                return questions.filter(q => q.isCorrect);
            case 'unanswered':
                return questions.filter(q => q.userAnswer === null);
            default:
                return questions;
        }
    };

    const filteredQuestions = getFilteredQuestions();

    const getAnswerStatus = (question: any) => {
        if (question.userAnswer === null) {
            return { icon: 'remove-circle', color: COLORS.gray[400], text: 'Tidak Dijawab' };
        }
        if (question.isCorrect) {
            return { icon: 'checkmark-circle', color: COLORS.success, text: 'Benar' };
        }
        return { icon: 'close-circle', color: COLORS.error, text: 'Salah' };
    };

    const answerStatus = getAnswerStatus(currentQ);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>Pembahasan</Text>
                    <Text style={styles.headerSubtitle}>
                        {currentSectionData.shortName} • Soal {currentQuestion + 1}
                    </Text>
                </View>
                <TouchableOpacity style={styles.bookmarkButton}>
                    <Ionicons name="bookmark-outline" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterTabs}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        style={[styles.filterTab, filterMode === 'all' && styles.filterTabActive]}
                        onPress={() => setFilterMode('all')}
                    >
                        <Text style={[styles.filterTabText, filterMode === 'all' && styles.filterTabTextActive]}>
                            Semua ({questions.length})
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterTab, filterMode === 'wrong' && styles.filterTabActive]}
                        onPress={() => setFilterMode('wrong')}
                    >
                        <Text style={[styles.filterTabText, filterMode === 'wrong' && styles.filterTabTextActive]}>
                            Salah ({questions.filter(q => !q.isCorrect && q.userAnswer !== null).length})
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterTab, filterMode === 'correct' && styles.filterTabActive]}
                        onPress={() => setFilterMode('correct')}
                    >
                        <Text style={[styles.filterTabText, filterMode === 'correct' && styles.filterTabTextActive]}>
                            Benar ({questions.filter(q => q.isCorrect).length})
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterTab, filterMode === 'unanswered' && styles.filterTabActive]}
                        onPress={() => setFilterMode('unanswered')}
                    >
                        <Text style={[styles.filterTabText, filterMode === 'unanswered' && styles.filterTabTextActive]}>
                            Tidak Dijawab ({questions.filter(q => q.userAnswer === null).length})
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Question Card */}
                <View style={styles.questionCard}>
                    <View style={styles.questionHeader}>
                        <View style={[styles.questionBadge, { backgroundColor: currentSectionData.color + '20' }]}>
                            <Text style={[styles.questionBadgeText, { color: currentSectionData.color }]}>
                                Nomor {currentQ.number}
                            </Text>
                        </View>
                        <View style={[styles.statusBadge, { backgroundColor: answerStatus.color + '20' }]}>
                            <Ionicons name={answerStatus.icon as any} size={14} color={answerStatus.color} />
                            <Text style={[styles.statusText, { color: answerStatus.color }]}>
                                {answerStatus.text}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.questionMeta}>
                        <View style={styles.metaItem}>
                            <MaterialIcons name="category" size={14} color={COLORS.text.secondary} />
                            <Text style={styles.metaText}>{currentQ.topic}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <MaterialIcons name="speed" size={14} color={COLORS.text.secondary} />
                            <Text style={styles.metaText}>{currentQ.difficulty}</Text>
                        </View>
                    </View>

                    <Text style={styles.questionText}>{currentQ.text}</Text>
                </View>

                {/* Options */}
                <View style={styles.optionsContainer}>
                    {currentQ.options.map((option, index) => {
                        const isCorrect = index === currentQ.correctAnswer;
                        const isUserAnswer = index === currentQ.userAnswer;
                        const showAsCorrect = isCorrect;
                        const showAsWrong = isUserAnswer && !isCorrect;

                        return (
                            <View
                                key={index}
                                style={[
                                    styles.optionCard,
                                    showAsCorrect && styles.optionCardCorrect,
                                    showAsWrong && styles.optionCardWrong,
                                ]}
                            >
                                <View style={[
                                    styles.optionRadio,
                                    showAsCorrect && styles.optionRadioCorrect,
                                    showAsWrong && styles.optionRadioWrong,
                                ]}>
                                    <Text style={[
                                        styles.optionLetter,
                                        (showAsCorrect || showAsWrong) && styles.optionLetterSelected,
                                    ]}>
                                        {String.fromCharCode(65 + index)}
                                    </Text>
                                </View>
                                <Text style={[
                                    styles.optionText,
                                    (showAsCorrect || showAsWrong) && styles.optionTextBold,
                                ]}>
                                    {option}
                                </Text>
                                {showAsCorrect && (
                                    <View style={styles.correctBadge}>
                                        <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                                        <Text style={styles.correctBadgeText}>Jawaban Benar</Text>
                                    </View>
                                )}
                                {showAsWrong && (
                                    <View style={styles.wrongBadge}>
                                        <Ionicons name="close-circle" size={24} color={COLORS.error} />
                                        <Text style={styles.wrongBadgeText}>Jawaban Kamu</Text>
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>

                {/* Explanation */}
                <View style={styles.explanationCard}>
                    <View style={styles.explanationHeader}>
                        <Ionicons name="information-circle" size={24} color={COLORS.info} />
                        <Text style={styles.explanationTitle}>Pembahasan Lengkap</Text>
                    </View>
                    <Text style={styles.explanationText}>{currentQ.explanation}</Text>

                    {currentQ.keyPoints && currentQ.keyPoints.length > 0 && (
                        <View style={styles.keyPointsSection}>
                            <Text style={styles.keyPointsTitle}>Poin Penting:</Text>
                            {currentQ.keyPoints.map((point, index) => (
                                <View key={index} style={styles.keyPointItem}>
                                    <View style={styles.keyPointDot} />
                                    <Text style={styles.keyPointText}>{point}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                {/* Discussion Section */}
                <View style={styles.discussionSection}>
                    <View style={styles.discussionHeader}>
                        <Ionicons name="chatbubbles" size={20} color={COLORS.primary} />
                        <Text style={styles.discussionTitle}>Diskusi Soal</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.discussionButton}
                        onPress={() => setShowInlineAI((v) => !v)}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.discussionButtonText}>
                            {showInlineAI ? 'Tutup AI Tutor' : 'Tanyakan ke AI Tutor'}
                        </Text>
                        <Ionicons name="sparkles" size={16} color={COLORS.primary} />
                    </TouchableOpacity>

                    {showInlineAI && (
                        <View style={{ marginTop: 12 }}>
                            <InlineAIChat />
                        </View>
                    )}
                </View>

                {/* Question Navigator */}
                <View style={styles.questionNavigator}>
                    <Text style={styles.navigatorTitle}>Navigasi Soal</Text>
                    <View style={styles.questionGrid}>
                        {filteredQuestions.map((q, idx) => {
                            const status = getAnswerStatus(q);
                            const isCurrent = idx === currentQuestion;

                            return (
                                <TouchableOpacity
                                    key={q.id}
                                    style={[
                                        styles.questionGridItem,
                                        isCurrent && styles.questionGridItemActive,
                                        { borderColor: status.color }
                                    ]}
                                    onPress={() => setCurrentQuestion(idx)}
                                >
                                    <Ionicons
                                        name={status.icon as any}
                                        size={16}
                                        color={isCurrent ? COLORS.white : status.color}
                                    />
                                    <Text style={[
                                        styles.questionGridText,
                                        isCurrent && styles.questionGridTextActive,
                                        { color: isCurrent ? COLORS.white : status.color }
                                    ]}>
                                        {q.number}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.navButton, currentQuestion === 0 && styles.navButtonDisabled]}
                    onPress={() => currentQuestion > 0 && setCurrentQuestion(currentQuestion - 1)}
                    disabled={currentQuestion === 0}
                >
                    <Ionicons
                        name="chevron-back"
                        size={20}
                        color={currentQuestion === 0 ? COLORS.gray[400] : COLORS.text.primary}
                    />
                    <Text style={[
                        styles.navButtonText,
                        currentQuestion === 0 && styles.navButtonTextDisabled
                    ]}>
                        Sebelumnya
                    </Text>
                </TouchableOpacity>

                <View style={styles.questionCounter}>
                    <Text style={styles.questionCounterText}>
                        {currentQuestion + 1} / {filteredQuestions.length}
                    </Text>
                </View>

                <TouchableOpacity
                    style={[
                        styles.navButton,
                        currentQuestion === filteredQuestions.length - 1 && styles.navButtonDisabled
                    ]}
                    onPress={() => currentQuestion < filteredQuestions.length - 1 && setCurrentQuestion(currentQuestion + 1)}
                    disabled={currentQuestion === filteredQuestions.length - 1}
                >
                    <Text style={[
                        styles.navButtonText,
                        currentQuestion === filteredQuestions.length - 1 && styles.navButtonTextDisabled
                    ]}>
                        Selanjutnya
                    </Text>
                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={currentQuestion === filteredQuestions.length - 1 ? COLORS.gray[400] : COLORS.text.primary}
                    />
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
    bookmarkButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterTabs: {
        backgroundColor: COLORS.white,
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray[200],
    },
    filterTab: {
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.sm,
        borderRadius: 20,
        backgroundColor: COLORS.gray[100],
        marginRight: SIZES.sm,
    },
    filterTabActive: {
        backgroundColor: COLORS.primary,
    },
    filterTabText: {
        fontSize: 13,
        color: COLORS.text.secondary,
        fontWeight: '600',
    },
    filterTabTextActive: {
        color: COLORS.white,
    },
    content: {
        flex: 1,
    },
    questionCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.xl,
        marginTop: SIZES.xl,
        borderRadius: 16,
        padding: SIZES.xl,
        ...SHADOWS.medium,
    },
    questionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.md,
    },
    questionBadge: {
        paddingHorizontal: SIZES.md,
        paddingVertical: 4,
        borderRadius: 8,
    },
    questionBadgeText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SIZES.md,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 11,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    questionMeta: {
        flexDirection: 'row',
        gap: SIZES.lg,
        marginBottom: SIZES.lg,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 12,
        color: COLORS.text.secondary,
        marginLeft: 6,
    },
    questionText: {
        fontSize: 16,
        color: COLORS.text.primary,
        lineHeight: 24,
        fontWeight: '500',
    },
    optionsContainer: {
        paddingHorizontal: SIZES.xl,
        marginTop: SIZES.xl,
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SIZES.lg,
        marginBottom: SIZES.md,
        borderWidth: 2,
        borderColor: COLORS.gray[200],
        ...SHADOWS.small,
    },
    optionCardCorrect: {
        borderColor: COLORS.success,
        backgroundColor: COLORS.success + '10',
    },
    optionCardWrong: {
        borderColor: COLORS.error,
        backgroundColor: COLORS.error + '10',
    },
    optionRadio: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.md,
    },
    optionRadioCorrect: {
        backgroundColor: COLORS.success,
    },
    optionRadioWrong: {
        backgroundColor: COLORS.error,
    },
    optionLetter: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.secondary,
    },
    optionLetterSelected: {
        color: COLORS.white,
    },
    optionText: {
        flex: 1,
        fontSize: 14,
        color: COLORS.text.primary,
        lineHeight: 20,
    },
    optionTextBold: {
        fontWeight: '600',
    },
    correctBadge: {
        alignItems: 'center',
        marginLeft: SIZES.md,
    },
    correctBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.success,
        marginTop: 2,
    },
    wrongBadge: {
        alignItems: 'center',
        marginLeft: SIZES.md,
    },
    wrongBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.error,
        marginTop: 2,
    },
    explanationCard: {
        backgroundColor: COLORS.info + '10',
        marginHorizontal: SIZES.xl,
        marginTop: SIZES.xl,
        borderRadius: 16,
        padding: SIZES.xl,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.info,
    },
    explanationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    explanationTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginLeft: SIZES.sm,
    },
    explanationText: {
        fontSize: 14,
        color: COLORS.text.primary,
        lineHeight: 22,
    },
    keyPointsSection: {
        marginTop: SIZES.lg,
        paddingTop: SIZES.lg,
        borderTopWidth: 1,
        borderTopColor: COLORS.info + '30',
    },
    keyPointsTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: SIZES.md,
    },
    keyPointItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SIZES.sm,
    },
    keyPointDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.info,
        marginTop: 8,
        marginRight: SIZES.md,
    },
    keyPointText: {
        flex: 1,
        fontSize: 13,
        color: COLORS.text.primary,
        lineHeight: 20,
    },
    discussionSection: {
        marginHorizontal: SIZES.xl,
        marginTop: SIZES.xl,
    },
    discussionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.md,
    },
    discussionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginLeft: SIZES.sm,
    },
    discussionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        paddingVertical: SIZES.md,
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    discussionButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginRight: SIZES.sm,
    },
    questionNavigator: {
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.xl,
        marginTop: SIZES.xxl,
        borderRadius: 16,
        padding: SIZES.xl,
        ...SHADOWS.small,
    },
    navigatorTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: SIZES.lg,
    },
    questionGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.sm,
    },
    questionGridItem: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    questionGridItemActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    questionGridText: {
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 2,
    },
    questionGridTextActive: {
        color: COLORS.white,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.lg,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.gray[200],
    },
    navButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.md,
        borderRadius: 12,
        backgroundColor: COLORS.gray[100],
    },
    navButtonDisabled: {
        opacity: 0.5,
    },
    navButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text.primary,
    },
    navButtonTextDisabled: {
        color: COLORS.gray[400],
    },
    questionCounter: {
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.md,
        backgroundColor: COLORS.primary + '20',
        borderRadius: 12,
    },
    questionCounterText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
});

export default TryoutPembahasanScreen;