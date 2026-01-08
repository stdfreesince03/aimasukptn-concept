// src/screens/MateriContentPlayScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Modal,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import InlineAIChat from '../components/InlineAIChat';
import { useNavigation, useRoute } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { VIDEOS } from '../data/mockData';

const { width } = Dimensions.get('window');
const VIDEO_HEIGHT = (width * 9) / 16; // 16:9 aspect ratio

const MateriContentPlayScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { videoId, subjectId } = route.params as { videoId: string; subjectId: string };

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(125); // seconds
  const [duration, setDuration] = useState(720); // 12 minutes
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [showSpeedModal, setShowSpeedModal] = useState(false);
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [quality, setQuality] = useState('720p');
  const [activeTab, setActiveTab] = useState<'overview' | 'resources' | 'notes'>('overview');

  // ✅ Inline AI mini chat
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState<
      Array<{ id: string; from: 'user' | 'ai'; text: string }>
  >([{ id: 'm0', from: 'ai', text: 'Halo! Tanya apa aja ya 😄' }]);

  const sendAi = () => {
    const msg = aiInput.trim();
    if (!msg) return;

    const userMsg = { id: `u-${Date.now()}`, from: 'user' as const, text: msg };
    setAiMessages((prev) => [userMsg, ...prev]);
    setAiInput('');

    // dummy AI reply (replace later)
    setTimeout(() => {
      const aiReply = {
        id: `a-${Date.now()}`,
        from: 'ai' as const,
        text: 'Oke! (Nanti ini diganti AI beneran ya.)',
      };
      setAiMessages((prev) => [aiReply, ...prev]);
    }, 450);
  };

  // Mock current video
  const currentVideo = VIDEOS.find((v) => v.id === videoId) || VIDEOS[0];

  // Mock related videos
  const relatedVideos = VIDEOS.slice(0, 5);

  // Mock resources/materials
  const resources = [
    { id: '1', name: 'Slide Materi.pdf', size: '2.4 MB', type: 'pdf' },
    { id: '2', name: 'Latihan Soal.pdf', size: '1.8 MB', type: 'pdf' },
    { id: '3', name: 'Kunci Jawaban.pdf', size: '850 KB', type: 'pdf' },
  ];

  // Mock notes
  const notes = [
    { id: '1', time: '2:15', text: 'Rumus dasar sangat penting untuk diingat' },
    { id: '2', time: '5:42', text: 'Contoh soal tipe A - sering keluar di SNBT' },
    { id: '3', time: '8:30', text: 'Tips mengerjakan cepat' },
  ];

  const playbackSpeeds = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
  const qualities = ['360p', '480p', '720p', '1080p'];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / duration) * 100;

  return (
      <View style={styles.container}>
        {/* Video Player */}
        <View style={styles.videoContainer}>
          {/* Video Placeholder (would be actual video player) */}
          <View style={styles.videoPlayer}>
            <View style={styles.videoPlaceholder}>
              <TouchableOpacity style={styles.playButton} onPress={() => setIsPlaying(!isPlaying)}>
                <Ionicons name={isPlaying ? 'pause' : 'play'} size={48} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            {/* Top Controls */}
            <View style={styles.videoTopControls}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color={COLORS.white} />
              </TouchableOpacity>
              <View style={styles.videoTitle}>
                <Text style={styles.videoTitleText} numberOfLines={1}>
                  {currentVideo.title}
                </Text>
              </View>
              <TouchableOpacity style={styles.videoActionButton}>
                <Ionicons name="ellipsis-vertical" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            {/* Bottom Controls */}
            <View style={styles.videoBottomControls}>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
              </View>
              <View style={styles.controlsRow}>
                <Text style={styles.timeText}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </Text>
                <View style={styles.rightControls}>
                  <TouchableOpacity style={styles.controlButton} onPress={() => setShowSpeedModal(true)}>
                    <Text style={styles.speedText}>{playbackSpeed}x</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.controlButton} onPress={() => setShowQualityModal(true)}>
                    <MaterialIcons name="settings" size={20} color={COLORS.white} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.controlButton}>
                    <MaterialIcons name="fullscreen" size={24} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/*/!* ✅ Tanya Kak-AI inline (below video) *!/*/}
        {/*<View style={styles.aiInlineWrap}>*/}
        {/*  <TouchableOpacity style={styles.aiHeader} onPress={() => setAiOpen((v) => !v)} activeOpacity={0.85}>*/}
        {/*    <View style={styles.aiHeaderLeft}>*/}
        {/*      <View style={styles.aiBadge}>*/}
        {/*        <FontAwesome5 name="robot" size={14} color={COLORS.white} />*/}
        {/*      </View>*/}
        {/*      <View>*/}
        {/*        <Text style={styles.aiTitle}>Tanya Kak-AI</Text>*/}
        {/*        <Text style={styles.aiSubtitle}>{aiOpen ? 'Tutup chat' : 'Klik untuk tanya apa aja'}</Text>*/}
        {/*      </View>*/}
        {/*    </View>*/}

        {/*    <Ionicons name={aiOpen ? 'chevron-up' : 'chevron-down'} size={22} color={COLORS.text.secondary} />*/}
        {/*  </TouchableOpacity>*/}

        {/*  {aiOpen && (*/}
        {/*      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>*/}
        {/*        <View style={styles.aiBody}>*/}
        {/*          <FlatList*/}
        {/*              data={aiMessages}*/}
        {/*              keyExtractor={(it) => it.id}*/}
        {/*              inverted*/}
        {/*              contentContainerStyle={{ paddingTop: 8 }}*/}
        {/*              renderItem={({ item }) => (*/}
        {/*                  <View style={[styles.aiBubble, item.from === 'user' ? styles.aiBubbleUser : styles.aiBubbleAI]}>*/}
        {/*                    <Text*/}
        {/*                        style={[*/}
        {/*                          styles.aiBubbleText,*/}
        {/*                          item.from === 'user' ? styles.aiBubbleTextUser : styles.aiBubbleTextAI,*/}
        {/*                        ]}*/}
        {/*                    >*/}
        {/*                      {item.text}*/}
        {/*                    </Text>*/}
        {/*                  </View>*/}
        {/*              )}*/}
        {/*          />*/}

        {/*          <View style={styles.aiComposer}>*/}
        {/*            <TextInput*/}
        {/*                value={aiInput}*/}
        {/*                onChangeText={setAiInput}*/}
        {/*                placeholder="Tanya di sini…"*/}
        {/*                placeholderTextColor={COLORS.text.secondary}*/}
        {/*                style={styles.aiInput}*/}
        {/*                multiline*/}
        {/*            />*/}
        {/*            <TouchableOpacity style={styles.aiSend} onPress={sendAi} activeOpacity={0.85}>*/}
        {/*              <Ionicons name="send" size={18} color={COLORS.white} />*/}
        {/*            </TouchableOpacity>*/}
        {/*          </View>*/}
        {/*        </View>*/}
        {/*      </KeyboardAvoidingView>*/}
        {/*  )}*/}
        {/*</View>*/}
        <View>
          <InlineAIChat/>
        </View>

        {/* Content Area */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Video Info */}
          <View style={styles.videoInfoCard}>
            <View style={styles.videoInfoHeader}>
              <View style={styles.instructorInfo}>
                <View style={styles.instructorAvatar}>
                  <Text style={styles.instructorInitial}>{currentVideo.instructor.charAt(0)}</Text>
                </View>
                <View>
                  <Text style={styles.instructorName}>{currentVideo.instructor}</Text>
                  <Text style={styles.videoDate}>Dipublikasikan 2 hari yang lalu</Text>
                </View>
              </View>
              <View style={styles.videoActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="bookmark-outline" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="share-social-outline" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.videoTitleLarge}>{currentVideo.title}</Text>

            <View style={styles.videoStats}>
              <View style={styles.statItem}>
                <Ionicons name="eye-outline" size={16} color={COLORS.text.secondary} />
                <Text style={styles.statText}>{currentVideo.views} views</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={styles.statText}>{currentVideo.rating}</Text>
              </View>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
                style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
                onPress={() => setActiveTab('overview')}
            >
              <Text style={[styles.tabText, activeTab === 'overview' && styles.tabTextActive]}>Deskripsi</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.tab, activeTab === 'resources' && styles.tabActive]}
                onPress={() => setActiveTab('resources')}
            >
              <Text style={[styles.tabText, activeTab === 'resources' && styles.tabTextActive]}>
                Materi ({resources.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.tab, activeTab === 'notes' && styles.tabActive]}
                onPress={() => setActiveTab('notes')}
            >
              <Text style={[styles.tabText, activeTab === 'notes' && styles.tabTextActive]}>
                Catatan ({notes.length})
              </Text>
            </TouchableOpacity>
          </View>

          {/* Tab Content */}
          {activeTab === 'overview' && (
              <View style={styles.tabContent}>
                <Text style={styles.descriptionText}>
                  Video ini membahas konsep fundamental yang sangat penting untuk SNBT. Materi mencakup teori dasar, contoh
                  soal, dan tips & trik mengerjakan soal dengan cepat dan efisien.
                  {'\n\n'}
                  Topik yang dibahas:
                  {'\n'}• Konsep dan definisi dasar
                  {'\n'}• Rumus-rumus penting
                  {'\n'}• Contoh soal tipe A, B, dan C
                  {'\n'}• Strategi mengerjakan soal
                  {'\n'}• Kesalahan umum yang harus dihindari
                </Text>
              </View>
          )}

          {activeTab === 'resources' && (
              <View style={styles.tabContent}>
                {resources.map((resource) => (
                    <TouchableOpacity key={resource.id} style={styles.resourceCard}>
                      <View style={styles.resourceIcon}>
                        <Ionicons name="document-text" size={24} color={COLORS.primary} />
                      </View>
                      <View style={styles.resourceInfo}>
                        <Text style={styles.resourceName}>{resource.name}</Text>
                        <Text style={styles.resourceSize}>{resource.size}</Text>
                      </View>
                      <TouchableOpacity style={styles.downloadButton}>
                        <Ionicons name="download-outline" size={20} color={COLORS.primary} />
                      </TouchableOpacity>
                    </TouchableOpacity>
                ))}
              </View>
          )}

          {activeTab === 'notes' && (
              <View style={styles.tabContent}>
                {notes.map((note) => (
                    <View key={note.id} style={styles.noteCard}>
                      <View style={styles.noteHeader}>
                        <View style={styles.noteTime}>
                          <Ionicons name="time-outline" size={14} color={COLORS.primary} />
                          <Text style={styles.noteTimeText}>{note.time}</Text>
                        </View>
                        <TouchableOpacity>
                          <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.text.secondary} />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.noteText}>{note.text}</Text>
                    </View>
                ))}

                <TouchableOpacity style={styles.addNoteButton}>
                  <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
                  <Text style={styles.addNoteText}>Tambah Catatan</Text>
                </TouchableOpacity>
              </View>
          )}

          {/* Related Videos */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Video Selanjutnya</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>Lihat Semua</Text>
              </TouchableOpacity>
            </View>

            {relatedVideos.map((video) => (
                <TouchableOpacity
                    key={video.id}
                    style={styles.relatedVideoCard}
                    onPress={() =>
                        navigation.navigate(
                            'MateriContentPlay' as never,
                            {
                              videoId: video.id,
                              subjectId: subjectId,
                            } as never
                        )
                    }
                >
                  <View style={styles.relatedThumbnail}>
                    <View style={styles.relatedThumbnailBg}>
                      <Ionicons name="play" size={24} color={COLORS.white} />
                    </View>
                    <View style={styles.relatedDuration}>
                      <Text style={styles.relatedDurationText}>{video.duration}</Text>
                    </View>
                  </View>
                  <View style={styles.relatedInfo}>
                    <Text style={styles.relatedTitle} numberOfLines={2}>
                      {video.title}
                    </Text>
                    <Text style={styles.relatedInstructor}>{video.instructor}</Text>
                    <View style={styles.relatedMeta}>
                      <View style={styles.relatedRating}>
                        <Ionicons name="star" size={12} color="#F59E0B" />
                        <Text style={styles.relatedRatingText}>{video.rating}</Text>
                      </View>
                      <Text style={styles.relatedViews}>{video.views} views</Text>
                    </View>
                  </View>
                </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Speed Modal */}
        <Modal visible={showSpeedModal} transparent animationType="slide">
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowSpeedModal(false)}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Kecepatan Putar</Text>
                <TouchableOpacity onPress={() => setShowSpeedModal(false)}>
                  <Ionicons name="close" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
              </View>

              {playbackSpeeds.map((speed) => (
                  <TouchableOpacity
                      key={speed}
                      style={styles.modalOption}
                      onPress={() => {
                        setPlaybackSpeed(speed);
                        setShowSpeedModal(false);
                      }}
                  >
                    <Text style={[styles.modalOptionText, playbackSpeed === speed && styles.modalOptionTextActive]}>
                      {speed}x
                    </Text>
                    {playbackSpeed === speed && <Ionicons name="checkmark" size={24} color={COLORS.primary} />}
                  </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Quality Modal */}
        <Modal visible={showQualityModal} transparent animationType="slide">
          <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowQualityModal(false)}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Kualitas Video</Text>
                <TouchableOpacity onPress={() => setShowQualityModal(false)}>
                  <Ionicons name="close" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
              </View>

              {qualities.map((q) => (
                  <TouchableOpacity
                      key={q}
                      style={styles.modalOption}
                      onPress={() => {
                        setQuality(q);
                        setShowQualityModal(false);
                      }}
                  >
                    <Text style={[styles.modalOptionText, quality === q && styles.modalOptionTextActive]}>{q}</Text>
                    {quality === q && <Ionicons name="checkmark" size={24} color={COLORS.primary} />}
                  </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  videoContainer: { backgroundColor: COLORS.text.primary },
  videoPlayer: {
    width: width,
    height: VIDEO_HEIGHT,
    backgroundColor: '#000',
    position: 'relative',
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 29, 92, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ✅ FIX: RN doesn't support CSS linear-gradient strings. Use overlay.
  videoTopControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: SIZES.lg,
    paddingBottom: SIZES.lg,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  videoTitle: { flex: 1, marginHorizontal: SIZES.md },
  videoTitleText: { color: COLORS.white, fontSize: 14, fontWeight: 'bold' },
  videoActionButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },

  videoBottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: SIZES.lg,
    paddingBottom: SIZES.lg,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  progressContainer: { marginBottom: SIZES.md },
  progressBar: { height: 3, backgroundColor: 'rgba(255, 255, 255, 0.3)', borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 2 },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeText: { color: COLORS.white, fontSize: 12, fontWeight: '600' },
  rightControls: { flexDirection: 'row', alignItems: 'center', gap: SIZES.md },
  controlButton: { padding: 4 },
  speedText: { color: COLORS.white, fontSize: 14, fontWeight: 'bold' },

  // ✅ Inline AI
  aiInlineWrap: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  aiHeader: {
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  aiHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  aiBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text.primary },
  aiSubtitle: { fontSize: 12, color: COLORS.text.secondary, marginTop: 2 },
  aiBody: { paddingHorizontal: SIZES.xl, paddingBottom: SIZES.lg },
  aiBubble: { maxWidth: '85%', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, marginBottom: 8 },
  aiBubbleAI: { alignSelf: 'flex-start', backgroundColor: COLORS.gray[100] },
  aiBubbleUser: { alignSelf: 'flex-end', backgroundColor: COLORS.primary },
  aiBubbleText: { fontSize: 13, lineHeight: 18 },
  aiBubbleTextAI: { color: COLORS.text.primary },
  aiBubbleTextUser: { color: COLORS.white, fontWeight: '600' },
  aiComposer: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginTop: 8 },
  aiInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 90,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: COLORS.text.primary,
    backgroundColor: COLORS.white,
  },
  aiSend: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: { flex: 1 },

  videoInfoCard: {
    backgroundColor: COLORS.white,
    padding: SIZES.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  videoInfoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.lg },
  instructorInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  instructorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  instructorInitial: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  instructorName: { fontSize: 14, fontWeight: 'bold', color: COLORS.text.primary },
  videoDate: { fontSize: 12, color: COLORS.text.secondary, marginTop: 2 },
  videoActions: { flexDirection: 'row', gap: SIZES.md },
  actionButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },

  videoTitleLarge: { fontSize: 18, fontWeight: 'bold', color: COLORS.text.primary, marginBottom: SIZES.md, lineHeight: 24 },
  videoStats: { flexDirection: 'row', gap: SIZES.lg },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statText: { fontSize: 13, color: COLORS.text.secondary, marginLeft: 6 },

  tabs: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  tab: { marginRight: SIZES.xl, paddingBottom: 4 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.primary },
  tabText: { fontSize: 14, color: COLORS.text.secondary, fontWeight: '600' },
  tabTextActive: { color: COLORS.primary },

  tabContent: { padding: SIZES.xl },
  descriptionText: { fontSize: 14, color: COLORS.text.primary, lineHeight: 22 },

  resourceCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12, padding: SIZES.lg, marginBottom: SIZES.md, ...SHADOWS.small },
  resourceIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: COLORS.primary + '20', justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
  resourceInfo: { flex: 1 },
  resourceName: { fontSize: 14, fontWeight: 'bold', color: COLORS.text.primary, marginBottom: 4 },
  resourceSize: { fontSize: 12, color: COLORS.text.secondary },
  downloadButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },

  noteCard: { backgroundColor: COLORS.white, borderRadius: 12, padding: SIZES.lg, marginBottom: SIZES.md, ...SHADOWS.small },
  noteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.sm },
  noteTime: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary + '20', paddingHorizontal: SIZES.sm, paddingVertical: 4, borderRadius: 8 },
  noteTimeText: { fontSize: 12, fontWeight: 'bold', color: COLORS.primary, marginLeft: 4 },
  noteText: { fontSize: 14, color: COLORS.text.primary, lineHeight: 20 },
  addNoteButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white, borderRadius: 12, padding: SIZES.lg, borderWidth: 2, borderColor: COLORS.primary, borderStyle: 'dashed' },
  addNoteText: { fontSize: 14, fontWeight: 'bold', color: COLORS.primary, marginLeft: SIZES.sm },

  section: { paddingHorizontal: SIZES.xl, marginTop: SIZES.xxl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.lg },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.text.primary },
  seeAll: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },

  relatedVideoCard: { flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 12, padding: SIZES.md, marginBottom: SIZES.md, ...SHADOWS.small },
  relatedThumbnail: { width: 120, height: 90, borderRadius: 10, backgroundColor: COLORS.gray[200], justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md, overflow: 'hidden', position: 'relative' },
  relatedThumbnailBg: { width: '100%', height: '100%', backgroundColor: COLORS.primary + '30', justifyContent: 'center', alignItems: 'center' },
  relatedDuration: { position: 'absolute', bottom: 6, right: 6, backgroundColor: 'rgba(0, 0, 0, 0.7)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  relatedDurationText: { fontSize: 10, fontWeight: 'bold', color: COLORS.white },

  relatedInfo: { flex: 1, justifyContent: 'space-between' },
  relatedTitle: { fontSize: 14, fontWeight: 'bold', color: COLORS.text.primary, marginBottom: 4, lineHeight: 18 },
  relatedInstructor: { fontSize: 12, color: COLORS.text.secondary, marginBottom: SIZES.sm },
  relatedMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  relatedRating: { flexDirection: 'row', alignItems: 'center' },
  relatedRatingText: { fontSize: 11, fontWeight: 'bold', color: COLORS.text.primary, marginLeft: 4 },
  relatedViews: { fontSize: 11, color: COLORS.text.secondary },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: COLORS.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SIZES.xl, borderBottomWidth: 1, borderBottomColor: COLORS.gray[200] },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.text.primary },
  modalOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SIZES.xl, paddingVertical: SIZES.lg },
  modalOptionText: { fontSize: 16, color: COLORS.text.primary },
  modalOptionTextActive: { color: COLORS.primary, fontWeight: 'bold' },
});

export default MateriContentPlayScreen;