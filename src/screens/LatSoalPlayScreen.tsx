// src/screens/LatSoalPlayScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import InlineAIChat from '../components/InlineAIChat';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const LatSoalPlayScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { mode } = (route.params || {}) as { mode?: 'learning' | 'review' };
  const isReviewMode = mode === 'review';
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(10).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(900); // 15 minutes
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [showExitModal, setShowExitModal] = useState(false);

  // Mock questions data
  const questions = [
    {
      id: 1,
      text: 'Jika semua A adalah B, dan semua B adalah C, maka dapat disimpulkan bahwa...',
      options: [
        'Semua A adalah C',
        'Semua C adalah A',
        'Beberapa A adalah C',
        'Tidak ada A yang C',
      ],
      correctAnswer: 0,
      explanation: 'Berdasarkan silogisme transitif, jika A⊆B dan B⊆C, maka A⊆C. Ini adalah prinsip dasar logika matematika.',
      hint: 'Pikirkan tentang himpunan dan subset',
    },
    {
      id: 2,
      text: 'Manakah dari berikut ini yang merupakan bilangan prima?',
      options: ['15', '21', '29', '33'],
      correctAnswer: 2,
      explanation: '29 adalah bilangan prima karena hanya dapat dibagi oleh 1 dan dirinya sendiri.',
      hint: 'Bilangan prima hanya memiliki 2 faktor',
    },
  ];

  const currentQ = questions[currentQuestion % questions.length];

  // Timer
  useEffect(() => {
    if (!isTimerActive) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsTimerActive(false);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < 9) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setShowExplanation(false);
    }
  };

  const handleFinish = () => {
    const correctCount = answers.filter((ans, idx) => ans === questions[idx % questions.length].correctAnswer).length;
    Alert.alert(
        'Latihan Selesai!',
        `Skor kamu: ${correctCount}/10\n\nMau lihat pembahasan lengkap?`,
        [
          { text: 'Keluar', onPress: () => navigation.goBack() },
          { text: 'Lihat Pembahasan', onPress: () => {} },
        ]
    );
  };

  const handleExit = () => {
    setShowExitModal(true);
  };

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleExit} style={styles.exitButton}>
            <Ionicons name="close" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.questionNumber}>Soal {currentQuestion + 1}/10</Text>
            <View style={styles.timer}>
              <Ionicons name="time-outline" size={16} color={COLORS.primary} />
              <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.flagButton}>
            <Ionicons name="flag-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${((currentQuestion + 1) / 10) * 100}%` }]} />
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Question */}
          <View style={styles.questionCard}>
            <View style={styles.questionHeader}>
              <View style={styles.questionBadge}>
                <MaterialIcons name="lightbulb-outline" size={16} color={COLORS.warning} />
                <Text style={styles.questionBadgeText}>Penalaran Umum</Text>
              </View>
              <TouchableOpacity style={styles.bookmarkButton}>
                <Ionicons name="bookmark-outline" size={20} color={COLORS.text.secondary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.questionText}>{currentQ.text}</Text>
          </View>

          {/* Options */}
          <View style={styles.optionsContainer}>
            {currentQ.options.map((option, index) => (
                <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionCard,
                      selectedAnswer === index && styles.optionCardSelected,
                      showExplanation && index === currentQ.correctAnswer && styles.optionCardCorrect,
                      showExplanation && selectedAnswer === index && index !== currentQ.correctAnswer && styles.optionCardWrong,
                    ]}
                    onPress={() => handleAnswerSelect(index)}
                    disabled={showExplanation}
                >
                  <View style={[
                    styles.optionRadio,
                    selectedAnswer === index && styles.optionRadioSelected,
                    showExplanation && index === currentQ.correctAnswer && styles.optionRadioCorrect,
                  ]}>
                    <Text style={[
                      styles.optionLetter,
                      selectedAnswer === index && styles.optionLetterSelected,
                      showExplanation && index === currentQ.correctAnswer && styles.optionLetterCorrect,
                    ]}>
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>
                  <Text style={[
                    styles.optionText,
                    selectedAnswer === index && styles.optionTextSelected,
                  ]}>
                    {option}
                  </Text>
                  {showExplanation && index === currentQ.correctAnswer && (
                      <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                  )}
                  {showExplanation && selectedAnswer === index && index !== currentQ.correctAnswer && (
                      <Ionicons name="close-circle" size={24} color={COLORS.error} />
                  )}
                </TouchableOpacity>
            ))}
          </View>

          {/* Hint Button */}
          {!showExplanation && (
              <TouchableOpacity style={styles.hintButton}>
                <Ionicons name="help-circle-outline" size={20} color={COLORS.info} />
                <Text style={styles.hintButtonText}>Lihat Hint</Text>
              </TouchableOpacity>
          )}

          {/* Explanation */}
          {/* Explanation */}
          {showExplanation && (
              <>
                <View style={styles.explanationCard}>
                  <View style={styles.explanationHeader}>
                    <Ionicons name="information-circle" size={24} color={COLORS.info} />
                    <Text style={styles.explanationTitle}>Pembahasan</Text>
                  </View>
                  <Text style={styles.explanationText}>{currentQ.explanation}</Text>
                </View>

                {isReviewMode && (
                    <View style={{ marginTop: 12, marginHorizontal: SIZES.xl }}>
                      <InlineAIChat />
                    </View>
                )}
              </>
          )}
          {/* Question Navigator */}
          <View style={styles.questionNavigator}>
            <Text style={styles.navigatorTitle}>Navigasi Soal</Text>
            <View style={styles.questionGrid}>
              {Array.from({ length: 10 }).map((_, idx) => (
                  <TouchableOpacity
                      key={idx}
                      style={[
                        styles.questionGridItem,
                        currentQuestion === idx && styles.questionGridItemActive,
                        answers[idx] !== null && styles.questionGridItemAnswered,
                      ]}
                      onPress={() => {
                        setCurrentQuestion(idx);
                        setSelectedAnswer(answers[idx]);
                        setShowExplanation(false);
                      }}
                  >
                    <Text style={[
                      styles.questionGridText,
                      currentQuestion === idx && styles.questionGridTextActive,
                      answers[idx] !== null && styles.questionGridTextAnswered,
                    ]}>
                      {idx + 1}
                    </Text>
                  </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.footer}>
          <View style={styles.footerActions}>
            <TouchableOpacity
                style={[styles.navButton, currentQuestion === 0 && styles.navButtonDisabled]}
                onPress={handlePrevious}
                disabled={currentQuestion === 0}
            >
              <Ionicons name="chevron-back" size={20} color={currentQuestion === 0 ? COLORS.gray[400] : COLORS.text.primary} />
              <Text style={[styles.navButtonText, currentQuestion === 0 && styles.navButtonTextDisabled]}>Sebelumnya</Text>
            </TouchableOpacity>

            {!showExplanation && selectedAnswer !== null && (
                <TouchableOpacity
                    style={styles.checkButton}
                    onPress={() => setShowExplanation(true)}
                >
                  <Text style={styles.checkButtonText}>Cek Jawaban</Text>
                </TouchableOpacity>
            )}

            {currentQuestion < 9 ? (
                <TouchableOpacity style={styles.navButton} onPress={handleNext}>
                  <Text style={styles.navButtonText}>Selanjutnya</Text>
                  <Ionicons name="chevron-forward" size={20} color={COLORS.text.primary} />
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
                  <Text style={styles.finishButtonText}>Selesai</Text>
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Exit Modal */}
        <Modal visible={showExitModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Ionicons name="warning-outline" size={48} color={COLORS.warning} />
              <Text style={styles.modalTitle}>Keluar dari Latihan?</Text>
              <Text style={styles.modalText}>
                Progress kamu akan hilang jika keluar sekarang. Yakin ingin keluar?
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity
                    style={styles.modalButtonCancel}
                    onPress={() => setShowExitModal(false)}
                >
                  <Text style={styles.modalButtonCancelText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.modalButtonConfirm}
                    onPress={() => {
                      setShowExitModal(false);
                      navigation.goBack();
                    }}
                >
                  <Text style={styles.modalButtonConfirmText}>Ya, Keluar</Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.lg,
    paddingTop: 50,
    paddingBottom: SIZES.md,
    backgroundColor: COLORS.white,
  },
  exitButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 12,
  },
  timerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 4,
  },
  flagButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    backgroundColor: COLORS.white,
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
    marginBottom: SIZES.lg,
  },
  questionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning + '20',
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 8,
  },
  questionBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.warning,
    marginLeft: 4,
  },
  bookmarkButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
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
    borderColor: COLORS.white,
    ...SHADOWS.small,
  },
  optionCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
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
  optionRadioSelected: {
    backgroundColor: COLORS.primary,
  },
  optionRadioCorrect: {
    backgroundColor: COLORS.success,
  },
  optionLetter: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
  },
  optionLetterSelected: {
    color: COLORS.white,
  },
  optionLetterCorrect: {
    color: COLORS.white,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text.primary,
    lineHeight: 20,
  },
  optionTextSelected: {
    fontWeight: '600',
  },
  hintButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.lg,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.info,
    backgroundColor: COLORS.white,
  },
  hintButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.info,
    marginLeft: SIZES.sm,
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
    marginBottom: SIZES.md,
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
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionGridItemActive: {
    backgroundColor: COLORS.primary,
  },
  questionGridItemAnswered: {
    backgroundColor: COLORS.success + '20',
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  questionGridText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
  },
  questionGridTextActive: {
    color: COLORS.white,
  },
  questionGridTextAnswered: {
    color: COLORS.success,
  },
  footer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
  },
  footerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  checkButton: {
    flex: 1,
    marginHorizontal: SIZES.md,
    backgroundColor: COLORS.info,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    alignItems: 'center',
  },
  checkButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  finishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    borderRadius: 12,
  },
  finishButtonText: {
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
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: SIZES.lg,
    marginBottom: SIZES.md,
  },
  modalText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SIZES.xxl,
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
    backgroundColor: COLORS.error,
    alignItems: 'center',
  },
  modalButtonConfirmText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default LatSoalPlayScreen;