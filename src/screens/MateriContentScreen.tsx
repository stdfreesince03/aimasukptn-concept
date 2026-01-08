import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import videoService, { Subject, Module, Video } from '../services/video.service';
import progressService from '../services/progress.service';
import { useAuth } from '../contexts/AuthContext';

const MateriContentScreen = ({ route }: any) => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { subjectId, highlightVideoId } = route.params || {};

  const scrollViewRef = useRef<ScrollView>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [videos, setVideos] = useState<{ [key: string]: Video[] }>({});
  const [loading, setLoading] = useState(true);
  const [expandedModules, setExpandedModules] = useState<{ [key: string]: boolean }>({});
  const [videoProgress, setVideoProgress] = useState<{ [key: string]: number }>({});

  // Track video positions for scrolling
  const [videoLayouts, setVideoLayouts] = useState<{ [key: string]: number }>({});

  // Filters
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'watching' | 'completed'>('all');

  // Stats
  const [completedVideos, setCompletedVideos] = useState(0);
  const [totalVideos, setTotalVideos] = useState(0);

  useEffect(() => {
    loadData();
  }, [subjectId]);

  useEffect(() => {
    // Auto-scroll to highlighted video after layouts are measured
    if (highlightVideoId && videoLayouts[highlightVideoId] !== undefined) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({
          y: videoLayouts[highlightVideoId] - 150, // Offset for header
          animated: true,
        });
      }, 800);
    }
  }, [highlightVideoId, videoLayouts]);

  const loadData = async () => {
    try {
      setLoading(true);

      // Load subject
      const subjectData = await videoService.getSubject(subjectId);
      setSubject(subjectData);

      // Load modules - NO orderBy
      const modulesData = await videoService.getModulesBySubject(subjectId);
      setModules(modulesData);

      // Load videos for each module - NO orderBy
      const videosData: { [key: string]: Video[] } = {};
      let totalVids = 0;

      for (const module of modulesData) {
        const moduleVideos = await videoService.getVideosByModule(module.id);
        videosData[module.id] = moduleVideos;
        totalVids += moduleVideos.length;
      }

      setVideos(videosData);
      setTotalVideos(totalVids);

      // Auto-expand first module or module with highlighted video
      const initialExpanded: { [key: string]: boolean } = {};

      if (highlightVideoId) {
        // Find and expand module containing highlighted video
        const allVideos = Object.entries(videosData).flatMap(([moduleId, vids]) =>
            vids.map(v => ({ ...v, moduleId }))
        );
        const targetVideo = allVideos.find(v => v.id === highlightVideoId);
        if (targetVideo) {
          initialExpanded[targetVideo.moduleId] = true;
        }
      } else if (modulesData.length > 0) {
        // Expand first module by default
        initialExpanded[modulesData[0].id] = true;
      }

      setExpandedModules(initialExpanded);

      // Load progress if user is logged in
      if (user) {
        try {
          const progressData = await progressService.getSubjectProgress(user.uid, subjectId);
          const progressMap: { [key: string]: number } = {};
          let completed = 0;

          progressData.forEach(p => {
            const percentage = Math.round((p.watchedSeconds / p.totalSeconds) * 100);
            progressMap[p.videoId] = percentage;
            if (p.completed) completed++;
          });

          setVideoProgress(progressMap);
          setCompletedVideos(completed);
        } catch (progressError) {
          console.error('Error loading progress:', progressError);
          // Continue without progress data
        }
      }
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const getFilteredVideos = (moduleId: string): Video[] => {
    const moduleVideos = videos[moduleId] || [];

    if (selectedFilter === 'all') {
      return moduleVideos;
    }

    if (selectedFilter === 'watching') {
      return moduleVideos.filter(v => {
        const progress = videoProgress[v.id] || 0;
        return progress > 0 && progress < 90;
      });
    }

    if (selectedFilter === 'completed') {
      return moduleVideos.filter(v => {
        const progress = videoProgress[v.id] || 0;
        return progress >= 90;
      });
    }

    return moduleVideos;
  };

  const completionPercentage = totalVideos > 0
      ? Math.round((completedVideos / totalVideos) * 100)
      : 0;

  if (loading) {
    return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Memuat konten...</Text>
        </View>
    );
  }

  if (!subject) {
    return (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={COLORS.error} />
          <Text style={styles.errorText}>Materi tidak ditemukan</Text>
          <TouchableOpacity
              style={styles.errorButton}
              onPress={() => navigation.goBack()}
          >
            <Text style={styles.errorButtonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
    );
  }

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{subject.name}</Text>
            <Text style={styles.headerSubtitle}>
              {subject.videoCount} Video • {subject.moduleCount} Bab
            </Text>
          </View>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
            ref={scrollViewRef}
            style={styles.content}
            showsVerticalScrollIndicator={false}
        >
          {/* Progress Card */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Progress Kamu</Text>
              <Text style={styles.progressPercentage}>{completionPercentage}%</Text>
            </View>
            <Text style={styles.progressSubtitle}>
              {completedVideos}/{totalVideos} video selesai
            </Text>
            <View style={styles.progressBarLarge}>
              <View
                  style={[
                    styles.progressBarFill,
                    { width: `${completionPercentage}%` }
                  ]}
              />
            </View>
          </View>

          {/* Filters */}
          <View style={styles.filters}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtersScroll}
            >
              <TouchableOpacity
                  style={[
                    styles.filterChip,
                    selectedFilter === 'all' && styles.filterChipActive
                  ]}
                  onPress={() => setSelectedFilter('all')}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedFilter === 'all' && styles.filterChipTextActive
                ]}>
                  Semua ({totalVideos})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                  style={[
                    styles.filterChip,
                    selectedFilter === 'watching' && styles.filterChipActive
                  ]}
                  onPress={() => setSelectedFilter('watching')}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedFilter === 'watching' && styles.filterChipTextActive
                ]}>
                  Sedang Ditonton
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                  style={[
                    styles.filterChip,
                    selectedFilter === 'completed' && styles.filterChipActive
                  ]}
                  onPress={() => setSelectedFilter('completed')}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedFilter === 'completed' && styles.filterChipTextActive
                ]}>
                  Selesai
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* Modules & Videos */}
          {modules.map((module, moduleIndex) => {
            const filteredVideos = getFilteredVideos(module.id);
            const isExpanded = expandedModules[module.id];

            if (selectedFilter !== 'all' && filteredVideos.length === 0) {
              return null; // Hide module if no videos match filter
            }

            return (
                <View key={module.id} style={styles.moduleContainer}>
                  {/* Module Header */}
                  <TouchableOpacity
                      style={styles.moduleHeader}
                      onPress={() => toggleModule(module.id)}
                  >
                    <View style={styles.moduleNumber}>
                      <Text style={styles.moduleNumberText}>{module.number}</Text>
                    </View>
                    <View style={styles.moduleInfo}>
                      <Text style={styles.moduleTitle}>Bab {module.number}: {module.title}</Text>
                      <Text style={styles.moduleMeta}>
                        {module.videoCount} Video • {module.totalDuration} menit
                      </Text>
                    </View>
                    <Ionicons
                        name={isExpanded ? "chevron-up" : "chevron-down"}
                        size={20}
                        color={COLORS.text.secondary}
                    />
                  </TouchableOpacity>

                  {/* Video List */}
                  {isExpanded && (
                      <View style={styles.videoList}>
                        {filteredVideos.map((video, videoIndex) => {
                          const progress = videoProgress[video.id] || 0;
                          const isHighlighted = video.id === highlightVideoId;

                          return (
                              <View
                                  key={video.id}
                                  onLayout={(event) => {
                                    const { y } = event.nativeEvent.layout;
                                    setVideoLayouts(prev => ({ ...prev, [video.id]: y }));
                                  }}
                              >
                                <TouchableOpacity
                                    style={[
                                      styles.videoCard,
                                      isHighlighted && styles.videoCardHighlight
                                    ]}
                                    onPress={() => navigation.navigate('MateriContentPlay' as never, {
                                      videoId: video.id,
                                      subjectId: subject.id,
                                    } as never)}
                                >
                                  <View style={styles.videoThumbnailSmall}>
                                    <Image
                                        source={{ uri: video.thumbnailUrl }}
                                        style={styles.videoThumbnailImage}
                                    />
                                    <View style={styles.playButtonSmall}>
                                      <Ionicons name="play" size={16} color={COLORS.white} />
                                    </View>
                                    <View style={styles.videoDurationSmall}>
                                      <Text style={styles.videoDurationText}>{video.duration}</Text>
                                    </View>
                                  </View>

                                  <View style={styles.videoDetails}>
                                    <View style={styles.videoHeader}>
                                      <Text style={styles.videoNumber}>VIDEO {video.number}</Text>
                                      {video.isPremium && (
                                          <View style={styles.premiumBadgeSmall}>
                                            <Ionicons name="star" size={10} color="#F59E0B" />
                                            <Text style={styles.premiumTextSmall}>PRO</Text>
                                          </View>
                                      )}
                                    </View>
                                    <Text style={styles.videoTitleText} numberOfLines={2}>
                                      {video.title}
                                    </Text>
                                    <Text style={styles.videoInstructor}>{video.instructor}</Text>

                                    {/* Progress Bar */}
                                    {progress > 0 && (
                                        <View style={styles.videoProgressContainer}>
                                          <View style={styles.videoProgressBarSmall}>
                                            <View
                                                style={[
                                                  styles.videoProgressFillSmall,
                                                  { width: `${progress}%` }
                                                ]}
                                            />
                                          </View>
                                          <Text style={styles.videoProgressTextSmall}>{progress}%</Text>
                                        </View>
                                    )}

                                    <View style={styles.videoFooter}>
                                      <View style={styles.videoRating}>
                                        <Ionicons name="star" size={12} color="#F59E0B" />
                                        <Text style={styles.videoRatingText}>{video.rating}</Text>
                                      </View>
                                      <Text style={styles.videoViews}>{video.views} views</Text>
                                    </View>
                                  </View>
                                </TouchableOpacity>
                              </View>
                          );
                        })}
                      </View>
                  )}
                </View>
            );
          })}

          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Bottom Action Button */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
              style={styles.continueButton}
              onPress={() => {
                // Navigate to first incomplete video or first video
                const firstIncompleteVideo = Object.values(videos)
                    .flat()
                    .find(v => !videoProgress[v.id] || videoProgress[v.id] < 90);

                const targetVideo = firstIncompleteVideo || Object.values(videos).flat()[0];

                if (targetVideo) {
                  navigation.navigate('MateriContentPlay' as never, {
                    videoId: targetVideo.id,
                    subjectId: subject.id,
                  } as never);
                }
              }}
          >
            <Ionicons name="play" size={20} color={COLORS.white} />
            <Text style={styles.continueButtonText}>Lanjutkan Belajar</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SIZES.md,
    fontSize: 14,
    color: COLORS.text.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SIZES.xl,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.text.secondary,
    marginTop: SIZES.md,
    marginBottom: SIZES.xl,
  },
  errorButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.md,
    borderRadius: 12,
  },
  errorButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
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
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  shareButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  progressCard: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 16,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  progressSubtitle: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: SIZES.md,
  },
  progressBarLarge: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 4,
  },
  filters: {
    marginTop: SIZES.xl,
  },
  filtersScroll: {
    paddingHorizontal: SIZES.xl,
    gap: SIZES.sm,
  },
  filterChip: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  filterChipTextActive: {
    color: COLORS.white,
  },
  moduleContainer: {
    marginTop: SIZES.xl,
    marginHorizontal: SIZES.xl,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SIZES.lg,
    ...SHADOWS.small,
  },
  moduleNumber: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  moduleNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  moduleMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  videoList: {
    marginTop: SIZES.sm,
  },
  videoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    ...SHADOWS.small,
  },
  videoCardHighlight: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  videoThumbnailSmall: {
    width: 100,
    height: 75,
    borderRadius: 8,
    backgroundColor: COLORS.gray[200],
    position: 'relative',
    marginRight: SIZES.md,
  },
  videoThumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  playButtonSmall: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 29, 92, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateX: -16 }, { translateY: -16 }],
  },
  videoDurationSmall: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  videoDurationText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  videoDetails: {
    flex: 1,
  },
  videoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  videoNumber: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  premiumBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  premiumTextSmall: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#F59E0B',
  },
  videoTitleText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 2,
    lineHeight: 18,
  },
  videoInstructor: {
    fontSize: 11,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  videoProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
    marginBottom: SIZES.sm,
  },
  videoProgressBarSmall: {
    flex: 1,
    height: 3,
    backgroundColor: COLORS.gray[200],
    borderRadius: 2,
    overflow: 'hidden',
  },
  videoProgressFillSmall: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  videoProgressTextSmall: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
    minWidth: 25,
  },
  videoFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  videoRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  videoRatingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  videoViews: {
    fontSize: 11,
    color: COLORS.text.secondary,
  },
  bottomBar: {
    paddingHorizontal: SIZES.xl,
    paddingVertical: SIZES.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: SIZES.lg,
    gap: SIZES.sm,
    ...SHADOWS.medium,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default MateriContentScreen;