import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import videoService, { Subject, Video } from '../services/video.service';
import progressService from '../services/progress.service';
import { useAuth } from '../contexts/AuthContext';

const { width } = Dimensions.get('window');

const MateriScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuth();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Video[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [subjectProgress, setSubjectProgress] = useState<{ [key: string]: number }>({});

  // Continue watching
  const [lastWatchedVideos, setLastWatchedVideos] = useState<any[]>([]);
  const [recommendedVideos, setRecommendedVideos] = useState<Video[]>([]);

  // Stats
  const [totalWatched, setTotalWatched] = useState(0);
  const [totalVideos, setTotalVideos] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [watchedHours, setWatchedHours] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      // Load subjects
      const subjectsData = await videoService.getSubjects();
      setSubjects(subjectsData);

      // Calculate total videos and duration
      const totalVids = subjectsData.reduce((sum, s) => sum + s.videoCount, 0);
      setTotalVideos(totalVids);

      // Calculate total duration in hours (each video ~12 min average)
      const totalDurationMinutes = totalVids * 12;
      const totalDurationHours = totalDurationMinutes / 60;
      setTotalDuration(parseFloat(totalDurationHours.toFixed(1)));

      if (user) {
        // Load actual progress
        let watchedCount = 0;
        let watchedMinutes = 0;
        const progressData: { [key: string]: number } = {};

        for (const subject of subjectsData) {
          const progress = await progressService.getSubjectProgress(user.uid, subject.id);
          const completed = progress.filter(p => p.completed).length;
          watchedCount += completed;

          // Calculate watched minutes
          const subjectWatchedMinutes = progress.reduce((sum, p) => {
            return sum + (p.watchedSeconds / 60);
          }, 0);
          watchedMinutes += subjectWatchedMinutes;

          const percentage = subject.videoCount > 0
              ? Math.round((completed / subject.videoCount) * 100)
              : 0;
          progressData[subject.id] = percentage;
        }

        setTotalWatched(watchedCount);

        // Set watched hours
        const watchedHrs = watchedMinutes / 60;
        setWatchedHours(parseFloat(watchedHrs.toFixed(1)));

        setSubjectProgress(progressData);

        // Load last watched videos
        await loadLastWatched(subjectsData);

        // Load recommended videos
        await loadRecommendations(subjectsData);
      } else {
        await loadRecommendations(subjectsData);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadLastWatched = async (subjectsData: Subject[]) => {
    if (!user) return;

    try {
      const allProgress = [];
      for (const subject of subjectsData) {
        const progress = await progressService.getSubjectProgress(user.uid, subject.id);
        allProgress.push(...progress);
      }

      const recentlyWatched = allProgress
          .filter(p => !p.completed && p.watchedSeconds > 0)
          .sort((a, b) => {
            const aTime = a.lastWatchedAt?.seconds || 0;
            const bTime = b.lastWatchedAt?.seconds || 0;
            return bTime - aTime;
          })
          .slice(0, 2);

      const videosWithDetails = await Promise.all(
          recentlyWatched.map(async (progress) => {
            const video = await videoService.getVideo(progress.videoId);
            if (video) {
              return {
                ...video,
                progress: {
                  ...progress,
                  percentage: Math.round((progress.watchedSeconds / progress.totalSeconds) * 100)
                }
              };
            }
            return null;
          })
      );

      setLastWatchedVideos(videosWithDetails.filter(v => v !== null));
    } catch (error) {
      console.error('Error loading last watched:', error);
    }
  };

  const loadRecommendations = async (subjectsData: Subject[]) => {
    try {
      if (subjectsData.length > 0) {
        const firstSubject = subjectsData[0];
        const videos = await videoService.getVideosBySubject(firstSubject.id);
        setRecommendedVideos(videos.slice(0, 4));
      }
    } catch (error) {
      console.error('Error loading recommendations:', error);
      setRecommendedVideos([]);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    if (query.trim().length < 2) {
      return;
    }

    try {
      setIsSearching(true);
      const results = await videoService.searchVideos(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const filteredSubjects = subjects.filter(subject =>
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasProgress = totalWatched > 0 || lastWatchedVideos.length > 0;

  if (loading) {
    return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Memuat materi...</Text>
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
          <Text style={styles.headerTitle}>Materi Video</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={COLORS.text.secondary} />
            <TextInput
                style={styles.searchInput}
                placeholder="Cari materi atau video..."
                value={searchQuery}
                onChangeText={handleSearch}
                placeholderTextColor={COLORS.text.light}
            />
            {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setIsSearching(false);
                }}>
                  <Ionicons name="close-circle" size={20} color={COLORS.text.secondary} />
                </TouchableOpacity>
            )}
          </View>

          {/* Search Results - Show when searching */}
          {searchQuery.length > 0 && (
              <View style={styles.searchResultsContainer}>
                {isSearching ? (
                    <View style={styles.searchLoading}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                      <Text style={styles.searchLoadingText}>Mencari...</Text>
                    </View>
                ) : searchResults.length > 0 ? (
                    <>
                      <Text style={styles.searchResultsTitle}>
                        {searchResults.length} video ditemukan
                      </Text>
                      <View style={styles.searchResultsList}>
                        {searchResults.map((video) => {
                          const subject = subjects.find(s => s.id === video.subjectId);
                          return (
                              <TouchableOpacity
                                  key={video.id}
                                  style={styles.searchResultItem}
                                  onPress={() => {
                                    setSearchQuery('');
                                    setSearchResults([]);
                                    navigation.navigate('MateriContent' as never, {
                                      subjectId: video.subjectId,
                                      highlightVideoId: video.id
                                    } as never);
                                  }}
                              >
                                <Image
                                    source={{ uri: video.thumbnailUrl }}
                                    style={styles.searchResultThumbnail}
                                />
                                <View style={styles.searchResultInfo}>
                                  <Text style={styles.searchResultTitle} numberOfLines={2}>
                                    {video.title}
                                  </Text>
                                  <View style={styles.searchResultMeta}>
                                    <View style={[
                                      styles.searchResultBadge,
                                      { backgroundColor: subject?.color + '20' }
                                    ]}>
                                      <Text style={[
                                        styles.searchResultBadgeText,
                                        { color: subject?.color }
                                      ]}>
                                        {subject?.name}
                                      </Text>
                                    </View>
                                    <Text style={styles.searchResultDuration}>{video.duration}</Text>
                                  </View>
                                  <Text style={styles.searchResultInstructor}>{video.instructor}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                              </TouchableOpacity>
                          );
                        })}
                      </View>
                    </>
                ) : (
                    <View style={styles.searchEmpty}>
                      <Ionicons name="search-outline" size={48} color={COLORS.gray[400]} />
                      <Text style={styles.searchEmptyText}>
                        Tidak ada video ditemukan untuk "{searchQuery}"
                      </Text>
                    </View>
                )}
              </View>
          )}

          {/* Only show rest of content when NOT searching */}
          {searchQuery.length === 0 && (
              <>
                {/* Stats */}
                <View style={styles.statsRow}>
                  <View style={styles.statCard}>
                    <View style={styles.statIcon}>
                      <Ionicons name="play-circle" size={24} color={COLORS.primary} />
                    </View>
                    <Text style={styles.statValue}>{totalWatched}/{totalVideos}</Text>
                    <Text style={styles.statLabel}>Video Ditonton</Text>
                  </View>
                  <View style={styles.statCard}>
                    <View style={styles.statIcon}>
                      <Ionicons name="time" size={24} color="#8B5CF6" />
                    </View>
                    <Text style={styles.statValue}>{watchedHours}/{totalDuration} Jam</Text>
                    <Text style={styles.statLabel}>Total Durasi</Text>
                  </View>
                </View>

                {/* Terakhir Ditonton - Only show if has progress */}
                {hasProgress && lastWatchedVideos.length > 0 && (
                    <View style={styles.section}>
                      <View style={styles.sectionHeader}>
                        <View style={styles.sectionHeaderLeft}>
                          <Ionicons name="time" size={20} color={COLORS.error} />
                          <Text style={styles.sectionTitle}>Terakhir Ditonton</Text>
                        </View>
                        <TouchableOpacity>
                          <Text style={styles.seeAll}>Lihat Semua</Text>
                        </TouchableOpacity>
                      </View>

                      <ScrollView
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={styles.horizontalScroll}
                      >
                        {lastWatchedVideos.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.videoCard}
                                onPress={() => navigation.navigate('MateriContentPlay' as never, {
                                  videoId: item.id,
                                  subjectId: item.subjectId
                                } as never)}
                            >
                              <View style={styles.videoThumbnail}>
                                <Image
                                    source={{ uri: item.thumbnailUrl }}
                                    style={styles.thumbnailImage}
                                />
                                <View style={styles.playButton}>
                                  <Ionicons name="play" size={24} color={COLORS.white} />
                                </View>
                                <View style={styles.duration}>
                                  <Text style={styles.durationText}>{item.duration}</Text>
                                </View>
                              </View>
                              <View style={styles.videoInfo}>
                                <Text style={styles.videoTitle} numberOfLines={2}>
                                  {item.title}
                                </Text>
                                <Text style={styles.videoMeta}>{item.instructor}</Text>
                                <View style={styles.videoProgress}>
                                  <View style={styles.videoProgressBar}>
                                    <View
                                        style={[
                                          styles.videoProgressFill,
                                          { width: `${item.progress.percentage}%` }
                                        ]}
                                    />
                                  </View>
                                  <Text style={styles.videoProgressText}>
                                    {item.progress.percentage}%
                                  </Text>
                                </View>
                              </View>
                            </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                )}

                {/* Rekomendasi */}
                {recommendedVideos.length > 0 && (
                    <View style={styles.section}>
                      <View style={styles.sectionHeader}>
                        <View style={styles.sectionHeaderLeft}>
                          <Ionicons name="bulb" size={20} color={COLORS.warning} />
                          <Text style={styles.sectionTitle}>
                            {hasProgress ? 'Lanjutkan Belajar' : 'Direkomendasikan Untukmu'}
                          </Text>
                        </View>
                        <TouchableOpacity>
                          <Text style={styles.seeAll}>Lihat Semua</Text>
                        </TouchableOpacity>
                      </View>

                      <ScrollView
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={styles.horizontalScroll}
                      >
                        {recommendedVideos.map((video) => (
                            <TouchableOpacity
                                key={video.id}
                                style={styles.videoCard}
                                onPress={() => navigation.navigate('MateriContentPlay' as never, {
                                  videoId: video.id,
                                  subjectId: video.subjectId
                                } as never)}
                            >
                              <View style={styles.videoThumbnail}>
                                <Image
                                    source={{ uri: video.thumbnailUrl }}
                                    style={styles.thumbnailImage}
                                />
                                <View style={styles.playButton}>
                                  <Ionicons name="play" size={24} color={COLORS.white} />
                                </View>
                                <View style={styles.duration}>
                                  <Text style={styles.durationText}>{video.duration}</Text>
                                </View>
                                {video.isPremium && (
                                    <View style={styles.premiumBadge}>
                                      <Ionicons name="star" size={12} color="#F59E0B" />
                                      <Text style={styles.premiumText}>PRO</Text>
                                    </View>
                                )}
                              </View>
                              <View style={styles.videoInfo}>
                                <Text style={styles.videoTitle} numberOfLines={2}>
                                  {video.title}
                                </Text>
                                <Text style={styles.videoMeta}>{video.instructor}</Text>
                                <View style={styles.videoStats}>
                                  <Ionicons name="star" size={12} color="#F59E0B" />
                                  <Text style={styles.videoRating}>{video.rating}</Text>
                                  <Text style={styles.videoViews}>{video.views} views</Text>
                                </View>
                              </View>
                            </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                )}

                {/* Categories */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Pilih Kategori</Text>

                  {filteredSubjects.length === 0 ? (
                      <View style={styles.emptyState}>
                        <Ionicons name="search-outline" size={48} color={COLORS.gray[400]} />
                        <Text style={styles.emptyText}>Tidak ada materi ditemukan</Text>
                      </View>
                  ) : (
                      filteredSubjects.map((subject) => {
                        const progress = subjectProgress[subject.id] || 0;
                        const progressColor =
                            progress >= 70 ? COLORS.success :
                                progress >= 40 ? COLORS.warning :
                                    COLORS.primary;

                        return (
                            <TouchableOpacity
                                key={subject.id}
                                style={styles.categoryCard}
                                onPress={() => navigation.navigate('MateriContent' as never, { subjectId: subject.id } as never)}
                            >
                              <View style={[styles.categoryIcon, { backgroundColor: subject.color + '20' }]}>
                                <Text style={styles.categoryEmoji}>{subject.icon}</Text>
                              </View>
                              <View style={styles.categoryInfo}>
                                <Text style={styles.categoryName}>{subject.name}</Text>
                                <Text style={styles.categoryMeta}>
                                  {subject.videoCount} Video • {subject.moduleCount} Modul
                                </Text>
                                <View style={styles.progressBarContainer}>
                                  <View style={styles.progressBar}>
                                    <View
                                        style={[
                                          styles.progressFill,
                                          { width: `${progress}%`, backgroundColor: progressColor }
                                        ]}
                                    />
                                  </View>
                                  <Text style={[styles.progressText, { color: progressColor }]}>
                                    {progress}%
                                  </Text>
                                </View>
                              </View>
                              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
                            </TouchableOpacity>
                        );
                      })
                  )}
                </View>
              </>
          )}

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
  filterButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  searchInput: {
    flex: 1,
    marginLeft: SIZES.md,
    fontSize: 14,
    color: COLORS.text.primary,
  },
  searchResultsContainer: {
    marginTop: SIZES.lg,
    paddingHorizontal: SIZES.xl,
    minHeight: 200,
  },
  searchLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.xl,
  },
  searchLoadingText: {
    marginLeft: SIZES.md,
    fontSize: 14,
    color: COLORS.text.secondary,
  },
  searchResultsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.md,
  },
  searchResultsList: {
    marginBottom: SIZES.xl,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SIZES.md,
    marginBottom: SIZES.sm,
    ...SHADOWS.small,
  },
  searchResultThumbnail: {
    width: 80,
    height: 60,
    borderRadius: 8,
    backgroundColor: COLORS.gray[200],
    marginRight: SIZES.md,
  },
  searchResultInfo: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 4,
    lineHeight: 18,
  },
  searchResultMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
    marginBottom: 4,
  },
  searchResultBadge: {
    paddingHorizontal: SIZES.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  searchResultBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  searchResultDuration: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  searchResultInstructor: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  searchEmpty: {
    alignItems: 'center',
    paddingVertical: SIZES.xxl * 2,
  },
  searchEmptyText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginTop: SIZES.md,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    gap: SIZES.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SIZES.lg,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  section: {
    marginTop: SIZES.xxl,
    paddingHorizontal: SIZES.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingRight: SIZES.xl,
  },
  videoCard: {
    width: width * 0.65,
    marginRight: SIZES.md,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  videoThumbnail: {
    width: '100%',
    height: 140,
    backgroundColor: COLORS.gray[200],
    position: 'relative',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 29, 92, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateX: -24 }, { translateY: -24 }],
  },
  duration: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  durationText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  premiumBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    gap: 4,
  },
  premiumText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: 'bold',
  },
  videoInfo: {
    padding: SIZES.md,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
    lineHeight: 18,
  },
  videoMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  videoProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
  },
  videoProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.gray[200],
    borderRadius: 2,
    overflow: 'hidden',
  },
  videoProgressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  videoProgressText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.primary,
    minWidth: 30,
  },
  videoStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  videoRating: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginRight: 8,
  },
  videoViews: {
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
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  categoryMeta: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  progressBarContainer: {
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
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    minWidth: 35,
    textAlign: 'right',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SIZES.xxl * 2,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginTop: SIZES.md,
  },
});

export default MateriScreen;