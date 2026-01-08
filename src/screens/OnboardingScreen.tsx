import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons, MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = () => {
  const navigation = useNavigation();

  const handleStart = () => {
    navigation.navigate('Login' as never); // ← CHANGED: Was 'Main', now 'Login'
  };

  return (
      <View style={styles.container}>
        {/* Top Section */}
        <View style={styles.topSection}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Ionicons name="school" size={20} color={COLORS.white} />
            </View>
            <Text style={styles.appName}>aimasukptn</Text>
          </View>

          {/* Illustration Cards */}
          <View style={styles.illustrationContainer}>
            {/* Left Card - Document Icon */}
            <View style={styles.cardLeft}>
              <View style={styles.cardIconWrapper}>
                <Ionicons name="document-text" size={32} color="#5B9EFF" />
              </View>
              <View style={styles.shimmer} />
              <View style={[styles.shimmer, { width: '50%', marginTop: 4 }]} />
            </View>

            {/* Right Card - Bot Chat */}
            <View style={styles.cardRight}>
              <View style={styles.cardRightMain}>
                <View style={styles.botIcon}>
                  <FontAwesome5 name="robot" size={16} color={COLORS.white} />
                </View>
                <View style={styles.chatBubble}>
                  <Text style={styles.chatText}>
                    Halo! Aku{'\n'}siap bantu{'\n'}kamu lolos{'\n'}PTN impian.
                  </Text>
                </View>
              </View>
              <View style={styles.shimmer} />
              <View style={[styles.shimmer, { width: '50%', marginTop: 4 }]} />
            </View>

            {/* Bottom Card - Progress */}
            <View style={styles.progressCard}>
              <Text style={styles.progressLabel}>Progress Belajar</Text>
              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>
              <Text style={styles.progressPercent}>92%</Text>
            </View>
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* Title */}
          <Text style={styles.title}>
            Masuk PTN Jadi{'\n'}
            <Text style={styles.titleHighlight}>Mudah & Terarah</Text>
          </Text>

          <Text style={styles.subtitle}>
            Platform belajar all-in-one dengan ribuan soal latihan dan asisten AI pintar siap menemanimu 24/7.
          </Text>

          {/* Features */}
          <View style={styles.features}>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>💡</Text>
              </View>
              <Text style={styles.featureText}>AI Tutor</Text>
            </View>

            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>📝</Text>
              </View>
              <Text style={styles.featureText}>Tryout</Text>
            </View>

            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>📈</Text>
              </View>
              <Text style={styles.featureText}>Analisis</Text>
            </View>
          </View>

          {/* CTA Button */}
          <TouchableOpacity style={styles.startButton} onPress={handleStart} activeOpacity={0.9}>
            <Text style={styles.startButtonText}>Mulai Perjalananku →</Text>
          </TouchableOpacity>

          {/* Login Link - NOW CLICKABLE */}
          <TouchableOpacity onPress={() => navigation.navigate('Login' as never)}>
            <Text style={styles.loginText}>
              Sudah punya akun? <Text style={styles.loginLink}>Masuk disini</Text>
            </Text>
          </TouchableOpacity>

          {/* Trust Indicator */}
          <View style={styles.trustIndicator}>
            <View style={styles.avatarGroup}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, styles.avatar2]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={[styles.avatar, styles.avatar3]}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
            </View>
            <Text style={styles.trustText}>Dipercaya 500k+ Pejuang PTN</Text>
          </View>
        </View>
      </View>
  );
};

// ALL STYLES UNCHANGED - Exact same as your original
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topSection: {
    backgroundColor: '#FFE5EE',
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: SIZES.xl,
    marginBottom: 20,
  },
  logo: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoIcon: {
    fontSize: 4,
  },
  appName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  illustrationContainer: {
    height: 220,
    marginTop: 20,
    paddingHorizontal: SIZES.xl,
    position: 'relative',
  },
  cardLeft: {
    position: 'absolute',
    left: SIZES.xl + 32,
    top: 20,
    width: 165,
    height: 120,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SIZES.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    transform: [{ rotate: '-5deg' }],
  },
  cardIconWrapper: {
    width: 50,
    height: 50,
    backgroundColor: '#E3F2FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shimmer: {
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    width: '80%',
  },
  cardRight: {
    position: 'absolute',
    right: SIZES.xl + 10,
    top: 10,
    width: 165,
    height: 120,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: SIZES.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
    transform: [{ rotate: '8deg' }],
  },
  cardRightMain: {
    flexDirection: 'row',
  },
  botIcon: {
    width: 30,
    height: 30,
    backgroundColor: COLORS.primary,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  chatBubble: {
    backgroundColor: COLORS.gray[100],
    marginLeft: 8,
    marginBottom: 10,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  chatText: {
    fontSize: 10,
    color: COLORS.text.secondary,
    lineHeight: 13,
  },
  greyLine: {
    height: 6,
    backgroundColor: COLORS.gray[200],
    borderRadius: 3,
    width: '80%',
  },
  progressCard: {
    position: 'absolute',
    bottom: 0,
    left: '18%',
    right: '18%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  progressLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 8,
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    width: '92%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.success,
    textAlign: 'right',
  },
  bottomSection: {
    flex: 1,
    paddingHorizontal: SIZES.xxxl,
    paddingTop: SIZES.xxxl,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    textAlign: 'center',
    lineHeight: 40,
  },
  titleHighlight: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: SIZES.md,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: SIZES.xl,
  },
  feature: {
    alignItems: 'center',
  },
  featureIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureText: {
    fontSize: 11,
    color: COLORS.text.secondary,
    marginTop: SIZES.sm,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: SIZES.lg,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginText: {
    textAlign: 'center',
    marginTop: SIZES.lg,
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  loginLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  trustIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SIZES.lg,
  },
  avatarGroup: {
    flexDirection: 'row',
    marginRight: SIZES.md,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  avatar2: {
    marginLeft: -10,
  },
  avatar3: {
    marginLeft: -10,
  },
  avatarText: {
    fontSize: 12,
  },
  trustText: {
    fontSize: 11,
    color: COLORS.text.secondary,
  },
});

export default OnboardingScreen;