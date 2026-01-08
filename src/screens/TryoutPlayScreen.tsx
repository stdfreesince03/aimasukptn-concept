// src/screens/TryoutPlayScreen.tsx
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
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const TryoutPlayScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { tryoutId } = route.params as { tryoutId: string };

  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ [key: string]: number | null }>({});
  const [timeRemaining, setTimeRemaining] = useState(9000); // 150 minutes = 9000 seconds
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showSectionModal, setShowSectionModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());

  // Mock tryout sections
  const sections = [
    {
      id: 'tps',
      name: 'Tes Potensi Skolastik',
      shortName: 'TPS',
      icon: '🧠',
      color: '#F97316',
      questionCount: 35,
      duration: 45,
      startIndex: 0,
    },
    {
      id: 'literasi',
      name: 'Literasi Bahasa',
      shortName: 'Literasi',
      icon: '📖',
      color: '#22C55E',
      questionCount: 30,
      duration: 45,
      startIndex: 35,
    },
    {
      id: 'tka',
      name: 'Tes Kemampuan Akademik',
      shortName: 'TKA',
      icon: '🔬',
      color: '#3B82F6',
      questionCount: 45,
      duration: 60,
      startIndex: 65,
    },
  ];

  // Mock questions (simplified - in real app would be per section)
  const questions = [
    {
      id: 'q1',
      section: 'tps',
      text: 'Jika semua A adalah B, dan semua B adalah C, maka dapat disimpulkan bahwa...',
      options: [
        'Semua A adalah C',
        'Semua C adalah A',
        'Beberapa A adalah C',
        'Tidak ada A yang C',
      ],
      correctAnswer: 0,
    },
    {
      id: 'q2',
      section: 'tps',
      text: 'Dalam suatu barisan aritmatika, suku ke-5 adalah 17 dan suku ke-8 adalah 26. Berapakah suku ke-12?',
      options: ['38', '40', '42', '44'],
      correctAnswer: 0,
    },
  ];

  const currentSectionData = sections[currentSection];
  const totalQuestions = sections.reduce((acc, s) => acc + s.questionCount, 0);
  const currentQuestionGlobal = currentSectionData.startIndex + currentQuestion;
  const currentQ = questions[currentQuestion % questions.length];
  const answerKey = `${currentSectionData.id}-${currentQuestion}`;

  // Timer
  useEffect(() => {
    if (!isTimerActive) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsTimerActive(false);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerActive]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    const newAnswers = { ...answers };
    newAnswers[answerKey] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < currentSectionData.questionCount - 1) {
      setCurrentQuestion(currentQuestion + 1);
      const nextKey = `${currentSectionData.id}-${currentQuestion + 1}`;
      setSelectedAnswer(answers[nextKey] !== undefined ? answers[nextKey] : null);
    } else if (currentSection < sections.length - 1) {
      // Move to next section
      setShowSectionModal(true);
    } else {
      // Last question - show submit
      setShowSubmitModal(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevKey = `${currentSectionData.id}-${currentQuestion - 1}`;
      setSelectedAnswer(answers[prevKey] !== undefined ? answers[prevKey] : null);
    } else if (currentSection > 0) {
      // Go back to previous section
      const prevSection = sections[currentSection - 1];
      setCurrentSection(currentSection - 1);
      setCurrentQuestion(prevSection.questionCount - 1);
      const prevKey = `${prevSection.id}-${prevSection.questionCount - 1}`;
      setSelectedAnswer(answers[prevKey] !== undefined ? answers[prevKey] : null);
    }
  };

  const handleSectionChange = (sectionIndex: number) => {
    setCurrentSection(sectionIndex);
    setCurrentQuestion(0);
    const firstKey = `${sections[sectionIndex].id}-0`;
    setSelectedAnswer(answers[firstKey] !== undefined ? answers[firstKey] : null);
    setShowSectionModal(false);
  };

  const handleNextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setCurrentQuestion(0);
      const firstKey = `${sections[currentSection + 1].id}-0`;
      setSelectedAnswer(answers[firstKey] !== undefined ? answers[firstKey] : null);
      setShowSectionModal(false);
    }
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(answerKey)) {
      newFlagged.delete(answerKey);
    } else {
      newFlagged.add(answerKey);
    }
    setFlaggedQuestions(newFlagged);
  };

  const getAnsweredCount = () => {
    return Object.keys(answers).filter(key => answers[key] !== null).length;
  };

  const handleSubmit = () => {
    const answeredCount = getAnsweredCount();
    const unansweredCount = totalQuestions - answeredCount;

    Alert.alert(
        'Tryout Selesai!',
        `Kamu telah menjawab ${answeredCount}/${totalQuestions} soal.\n${unansweredCount > 0 ? `${unansweredCount} soal belum dijawab.\n\n` : ''}Hasil akan diproses dan tersedia dalam beberapa menit.`,
        [
          {
            text: 'Lihat Hasil',
            onPress: () => {
              // Navigate to results screen
              navigation.navigate('TryoutResult' as never, { tryoutId });
            }
          },
        ]
    );
  };

  const handleAutoSubmit = () => {
    Alert.alert(
        'Waktu Habis!',
        'Tryout otomatis tersubmit karena waktu telah habis.',
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('TryoutResult' as never, { tryoutId });
            }
          },
        ]
    );
  };

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowExitModal(true)} style={styles.exitButton}>
            <Ionicons name="close" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.sectionName}>{currentSectionData.shortName}</Text>
            <Text style={styles.questionNumber}>
              Soal {currentQuestion + 1}/{currentSectionData.questionCount}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <View style={[styles.timer, timeRemaining < 300 && styles.timerWarning]}>
              <Ionicons
                  name="time-outline"
                  size={16}
                  color={timeRemaining < 300 ? COLORS.error : COLORS.primary}
              />
              <Text style={[styles.timerText, timeRemaining < 300 && styles.timerTextWarning]}>
                {formatTime(timeRemaining)}
              </Text>
            </View>
          </View>
        </View>

        {/* Section Tabs */}
        <View style={styles.sectionTabs}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {sections.map((section, index) => {
              const sectionAnswered = Array.from({ length: section.questionCount }, (_, i) =>
                  answers[`${section.id}-${i}`] !== undefined && answers[`${section.id}-${i}`] !== null
              ).filter(Boolean).length;

              return (
                  <TouchableOpacity
                      key={section.id}
                      style={[
                        styles.sectionTab,
                        currentSection === index && styles.sectionTabActive,
                        { borderBottomColor: section.color }
                      ]}
                      onPress={() => handleSectionChange(index)}
                  >
                    <Text style={styles.sectionTabEmoji}>{section.icon}</Text>
                    <Text style={[
                      styles.sectionTabText,
                      currentSection === index && styles.sectionTabTextActive
                    ]}>
                      {section.shortName}
                    </Text>
                    <Text style={styles.sectionTabProgress}>
                      {sectionAnswered}/{section.questionCount}
                    </Text>
                  </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
                style={[
                  styles.progressFill,
                  {
                    width: `${((currentQuestionGlobal + 1) / totalQuestions) * 100}%`,
                    backgroundColor: currentSectionData.color
                  }
                ]}
            />
          </View>
          <Text style={styles.progressText}>
            Total: {currentQuestionGlobal + 1}/{totalQuestions}
          </Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Question */}
          <View style={styles.questionCard}>
            <View style={styles.questionHeader}>
              <View style={[styles.questionBadge, { backgroundColor: currentSectionData.color + '20' }]}>
                <Text style={[styles.questionBadgeText, { color: currentSectionData.color }]}>
                  {currentSectionData.name}
                </Text>
              </View>
              <TouchableOpacity
                  style={styles.flagButton}
                  onPress={toggleFlag}
              >
                <Ionicons
                    name={flaggedQuestions.has(answerKey) ? "flag" : "flag-outline"}
                    size={20}
                    color={flaggedQuestions.has(answerKey) ? COLORS.error : COLORS.text.secondary}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.questionNumber}>Nomor {currentQuestionGlobal + 1}</Text>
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
                    ]}
                    onPress={() => handleAnswerSelect(index)}
                >
                  <View style={[
                    styles.optionRadio,
                    selectedAnswer === index && styles.optionRadioSelected,
                  ]}>
                    <Text style={[
                      styles.optionLetter,
                      selectedAnswer === index && styles.optionLetterSelected,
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
                  {selectedAnswer === index && (
                      <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
            ))}
          </View>

          {/* Question Navigator */}
          <View style={styles.questionNavigator}>
            <Text style={styles.navigatorTitle}>Navigasi Soal - {currentSectionData.name}</Text>
            <View style={styles.questionGrid}>
              {Array.from({ length: currentSectionData.questionCount }).map((_, idx) => {
                const qKey = `${currentSectionData.id}-${idx}`;
                const isAnswered = answers[qKey] !== undefined && answers[qKey] !== null;
                const isFlagged = flaggedQuestions.has(qKey);
                const isCurrent = idx === currentQuestion;

                return (
                    <TouchableOpacity
                        key={idx}
                        style={[
                          styles.questionGridItem,
                          isCurrent && styles.questionGridItemActive,
                          isAnswered && styles.questionGridItemAnswered,
                          isFlagged && styles.questionGridItemFlagged,
                        ]}
                        onPress={() => {
                          setCurrentQuestion(idx);
                          setSelectedAnswer(answers[qKey] !== undefined ? answers[qKey] : null);
                        }}
                    >
                      <Text style={[
                        styles.questionGridText,
                        isCurrent && styles.questionGridTextActive,
                        isAnswered && !isCurrent && styles.questionGridTextAnswered,
                      ]}>
                        {idx + 1}
                      </Text>
                      {isFlagged && (
                          <View style={styles.flagIndicator}>
                            <Ionicons name="flag" size={10} color={COLORS.error} />
                          </View>
                      )}
                    </TouchableOpacity>
                );
              })}
            </View>

            {/* Legend */}
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendBox, styles.legendBoxCurrent]} />
                <Text style={styles.legendText}>Soal Ini</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendBox, styles.legendBoxAnswered]} />
                <Text style={styles.legendText}>Dijawab</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendBox, styles.legendBoxUnanswered]} />
                <Text style={styles.legendText}>Belum</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendBox, styles.legendBoxFlagged]} />
                <Text style={styles.legendText}>Ditandai</Text>
              </View>
            </View>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom Actions */}
        <View style={styles.footer}>
          <View style={styles.footerTop}>
            <View style={styles.answeredInfo}>
              <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
              <Text style={styles.answeredText}>
                {getAnsweredCount()}/{totalQuestions} Terjawab
              </Text>
            </View>
            <TouchableOpacity
                style={styles.raguButton}
                onPress={toggleFlag}
            >
              <Ionicons
                  name={flaggedQuestions.has(answerKey) ? "flag" : "flag-outline"}
                  size={16}
                  color={flaggedQuestions.has(answerKey) ? COLORS.error : COLORS.text.secondary}
              />
              <Text style={styles.raguText}>Ragu-ragu</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.footerActions}>
            <TouchableOpacity
                style={[styles.navButton, (currentQuestion === 0 && currentSection === 0) && styles.navButtonDisabled]}
                onPress={handlePrevious}
                disabled={currentQuestion === 0 && currentSection === 0}
            >
              <Ionicons
                  name="chevron-back"
                  size={20}
                  color={(currentQuestion === 0 && currentSection === 0) ? COLORS.gray[400] : COLORS.text.primary}
              />
              <Text style={[
                styles.navButtonText,
                (currentQuestion === 0 && currentSection === 0) && styles.navButtonTextDisabled
              ]}>
                Sebelumnya
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.sectionButton}
                onPress={() => setShowSectionModal(true)}
            >
              <MaterialIcons name="apps" size={20} color={COLORS.primary} />
            </TouchableOpacity>

            {currentQuestion === currentSectionData.questionCount - 1 && currentSection === sections.length - 1 ? (
                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={() => setShowSubmitModal(true)}
                >
                  <Text style={styles.submitButtonText}>Selesai</Text>
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={styles.navButton} onPress={handleNext}>
                  <Text style={styles.navButtonText}>Selanjutnya</Text>
                  <Ionicons name="chevron-forward" size={20} color={COLORS.text.primary} />
                </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Section Transition Modal */}
        <Modal visible={showSectionModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={[styles.modalIconContainer, { backgroundColor: currentSectionData.color + '20' }]}>
                <Text style={styles.modalEmoji}>{currentSectionData.icon}</Text>
              </View>
              <Text style={styles.modalTitle}>
                {currentSection < sections.length - 1 ? 'Lanjut ke Bagian Selanjutnya?' : 'Bagian Terakhir'}
              </Text>
              <Text style={styles.modalText}>
                {currentSection < sections.length - 1
                    ? `Kamu akan melanjutkan ke ${sections[currentSection + 1].name}`
                    : 'Ini adalah bagian terakhir dari tryout'}
              </Text>

              {/* Section Summary */}
              <View style={styles.sectionSummary}>
                {sections.map((section, index) => {
                  const sectionAnswered = Array.from({ length: section.questionCount }, (_, i) =>
                      answers[`${section.id}-${i}`] !== undefined && answers[`${section.id}-${i}`] !== null
                  ).filter(Boolean).length;

                  return (
                      <TouchableOpacity
                          key={section.id}
                          style={styles.sectionSummaryItem}
                          onPress={() => handleSectionChange(index)}
                      >
                        <View style={[styles.sectionSummaryIcon, { backgroundColor: section.color + '20' }]}>
                          <Text style={styles.sectionSummaryEmoji}>{section.icon}</Text>
                        </View>
                        <View style={styles.sectionSummaryInfo}>
                          <Text style={styles.sectionSummaryName}>{section.shortName}</Text>
                          <Text style={styles.sectionSummaryProgress}>
                            {sectionAnswered}/{section.questionCount}
                          </Text>
                        </View>
                        {index <= currentSection && (
                            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                        )}
                      </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                    style={styles.modalButtonSecondary}
                    onPress={() => setShowSectionModal(false)}
                >
                  <Text style={styles.modalButtonSecondaryText}>Tetap Disini</Text>
                </TouchableOpacity>
                {currentSection < sections.length - 1 && (
                    <TouchableOpacity
                        style={styles.modalButtonPrimary}
                        onPress={handleNextSection}
                    >
                      <Text style={styles.modalButtonPrimaryText}>Lanjut</Text>
                      <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
                    </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </Modal>

        {/* Submit Confirmation Modal */}
        <Modal visible={showSubmitModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={[styles.modalIconContainer, { backgroundColor: COLORS.warning + '20' }]}>
                <Ionicons name="warning-outline" size={48} color={COLORS.warning} />
              </View>
              <Text style={styles.modalTitle}>Yakin Selesai?</Text>
              <Text style={styles.modalText}>
                Kamu telah menjawab {getAnsweredCount()}/{totalQuestions} soal.
                {getAnsweredCount() < totalQuestions && `\n\n${totalQuestions - getAnsweredCount()} soal belum dijawab.`}
                {flaggedQuestions.size > 0 && `\n${flaggedQuestions.size} soal ditandai ragu-ragu.`}
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity
                    style={styles.modalButtonSecondary}
                    onPress={() => setShowSubmitModal(false)}
                >
                  <Text style={styles.modalButtonSecondaryText}>Periksa Lagi</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.modalButtonPrimary, { backgroundColor: COLORS.success }]}
                    onPress={handleSubmit}
                >
                  <Text style={styles.modalButtonPrimaryText}>Submit</Text>
                  <Ionicons name="checkmark" size={20} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Exit Modal */}
        <Modal visible={showExitModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Ionicons name="alert-circle-outline" size={64} color={COLORS.error} />
              <Text style={styles.modalTitle}>Keluar dari Tryout?</Text>
              <Text style={styles.modalText}>
                Progress kamu akan hilang jika keluar sekarang. Yakin ingin keluar?
              </Text>
              <View style={styles.modalActions}>
                <TouchableOpacity
                    style={styles.modalButtonSecondary}
                    onPress={() => setShowExitModal(false)}
                >
                  <Text style={styles.modalButtonSecondaryText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.modalButtonPrimary, { backgroundColor: COLORS.error }]}
                    onPress={() => {
                      setShowExitModal(false);
                      navigation.goBack();
                    }}
                >
                  <Text style={styles.modalButtonPrimaryText}>Ya, Keluar</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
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
  sectionName: {
    fontSize: 12,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: 2,
  },
  headerRight: {
    width: 80,
    alignItems: 'flex-end',
  },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SIZES.md,
    paddingVertical: 6,
    borderRadius: 12,
  },
  timerWarning: {
    backgroundColor: COLORS.error + '20',
  },
  timerText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 4,
  },
  timerTextWarning: {
    color: COLORS.error,
  },
  sectionTabs: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  sectionTab: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    alignItems: 'center',
  },
  sectionTabActive: {
    borderBottomWidth: 3,
  },
  sectionTabEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  sectionTabText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    fontWeight: '600',
    marginBottom: 2,
  },
  sectionTabTextActive: {
    color: COLORS.text.primary,
  },
  sectionTabProgress: {
    fontSize: 10,
    color: COLORS.text.secondary,
  },
  progressContainer: {
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    backgroundColor: COLORS.white,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.gray[200],
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    color: COLORS.text.secondary,
    textAlign: 'right',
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
    paddingHorizontal: SIZES.md,
    paddingVertical: 4,
    borderRadius: 8,
  },
  questionBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  flagButton: {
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
  optionTextSelected: {
    fontWeight: '600',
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
    marginBottom: SIZES.lg,
  },
  questionGridItem: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  questionGridItemActive: {
    backgroundColor: COLORS.primary,
  },
  questionGridItemAnswered: {
    backgroundColor: COLORS.success + '20',
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  questionGridItemFlagged: {
    borderWidth: 2,
    borderColor: COLORS.error,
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
  flagIndicator: {
    position: 'absolute',
    top: 2,
    right: 2,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 6,
  },
  legendBoxCurrent: {
    backgroundColor: COLORS.primary,
  },
  legendBoxAnswered: {
    backgroundColor: COLORS.success + '20',
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  legendBoxUnanswered: {
    backgroundColor: COLORS.gray[100],
  },
  legendBoxFlagged: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.error,
  },
  legendText: {
    fontSize: 11,
    color: COLORS.text.secondary,
  },
  footer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
  },
  footerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  answeredInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  answeredText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginLeft: 6,
    fontWeight: '600',
  },
  raguButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.gray[100],
  },
  raguText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginLeft: 6,
    fontWeight: '600',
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
  sectionButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    borderRadius: 12,
  },
  submitButtonText: {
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
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  modalEmoji: {
    fontSize: 40,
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
  sectionSummary: {
    width: '100%',
    marginBottom: SIZES.xl,
  },
  sectionSummaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray[50],
    borderRadius: 12,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
  },
  sectionSummaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  sectionSummaryEmoji: {
    fontSize: 20,
  },
  sectionSummaryInfo: {
    flex: 1,
  },
  sectionSummaryName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 2,
  },
  sectionSummaryProgress: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  modalActions: {
    flexDirection: 'row',
    gap: SIZES.md,
    width: '100%',
  },
  modalButtonSecondary: {
    flex: 1,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    backgroundColor: COLORS.gray[100],
    alignItems: 'center',
  },
  modalButtonSecondaryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  modalButtonPrimary: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SIZES.md,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
  },
  modalButtonPrimaryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
    marginRight: SIZES.sm,
  },
});

export default TryoutPlayScreen;