// src/screens/ProfileScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { seedFirestore } from '../scripts/seedFirestore';
import { useAuth } from '../contexts/AuthContext'; // adjust path

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const { logout } = useAuth();
  const handleLogout = () => Alert.alert('Keluar', 'Yakin?', [
    { text: 'Batal', style: 'cancel' },
    { text: 'Keluar', style: 'destructive', onPress: logout },
  ]);

  return (
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="settings-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* User Info Card */}
          <View style={styles.userCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>W</Text>
              <TouchableOpacity style={styles.editAvatarButton}>
                <Ionicons name="camera" size={16} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Winata</Text>
              <Text style={styles.userEmail}>winata@example.com</Text>
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.premiumText}>Premium Member</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Feather name="edit-2" size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Hari Belajar</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statValue}>850</Text>
              <Text style={styles.statLabel}>Soal Selesai</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statValue}>Top 5%</Text>
              <Text style={styles.statLabel}>Peringkat</Text>
            </View>
          </View>

          {/* Premium Banner */}
          <View style={styles.premiumBanner}>
            <View style={styles.premiumContent}>
              <Ionicons name="rocket" size={32} color="#F59E0B" />
              <View style={styles.premiumInfo}>
                <Text style={styles.premiumTitle}>Upgrade ke Premium</Text>
                <Text style={styles.premiumSubtitle}>
                  Akses penuh semua fitur, tryout unlimited & pembahasan lengkap
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>Upgrade Sekarang</Text>
              <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Menu Sections */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Akun</Text>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#FFF7ED' }]}>
                <Ionicons name="person-outline" size={20} color="#F97316" />
              </View>
              <Text style={styles.menuText}>Informasi Pribadi</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="school-outline" size={20} color="#3B82F6" />
              </View>
              <Text style={styles.menuText}>PTN Pilihan</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#F0FDFA' }]}>
                <Ionicons name="card-outline" size={20} color="#06B6D4" />
              </View>
              <Text style={styles.menuText}>Langganan & Pembayaran</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>
          </View>

          {/* Preferensi */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferensi</Text>

            <View style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="notifications-outline" size={20} color="#F59E0B" />
              </View>
              <Text style={styles.menuText}>Notifikasi</Text>
              <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: COLORS.gray[300], true: COLORS.primary }}
                  thumbColor={COLORS.white}
              />
            </View>

            <View style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#F3E8FF' }]}>
                <Ionicons name="moon-outline" size={20} color="#8B5CF6" />
              </View>
              <Text style={styles.menuText}>Mode Gelap</Text>
              <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: COLORS.gray[300], true: COLORS.primary }}
                  thumbColor={COLORS.white}
              />
            </View>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#DBEAFE' }]}>
                <Ionicons name="language-outline" size={20} color="#3B82F6" />
              </View>
              <Text style={styles.menuText}>Bahasa</Text>
              <View style={styles.menuBadge}>
                <Text style={styles.menuBadgeText}>Indonesia</Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Lainnya */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lainnya</Text>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#F0FDF4' }]}>
                <Ionicons name="help-circle-outline" size={20} color="#22C55E" />
              </View>
              <Text style={styles.menuText}>Pusat Bantuan</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#FFF1F2' }]}>
                <Ionicons name="document-text-outline" size={20} color="#EF4444" />
              </View>
              <Text style={styles.menuText}>Kebijakan Privasi</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="information-circle-outline" size={20} color="#EF4444" />
              </View>
              <Text style={styles.menuText}>Tentang Aplikasi</Text>
              <View style={styles.menuBadge}>
                <Text style={styles.menuBadgeText}>v1.0.0</Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
              </View>
            </TouchableOpacity>
          </View>
          {/* Logout Button */}
          <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.85}
          >
            <Text style={styles.logoutText}>Keluar</Text>
          </TouchableOpacity>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.xl,
    paddingTop: 60,
    paddingBottom: SIZES.lg,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  settingsButton: {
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
  userCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 16,
    padding: SIZES.xl,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.lg,
    position: 'relative',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: SIZES.sm,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  premiumText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#F59E0B',
    marginLeft: 4,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.md,
    borderRadius: 16,
    padding: SIZES.lg,
    flexDirection: 'row',
    ...SHADOWS.small,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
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
  premiumBanner: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 16,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  premiumInfo: {
    flex: 1,
    marginLeft: SIZES.md,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  premiumSubtitle: {
    fontSize: 12,
    color: COLORS.white,
    opacity: 0.9,
    lineHeight: 18,
  },
  upgradeButton: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: SIZES.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: SIZES.sm,
  },
  section: {
    marginTop: SIZES.xxl,
    paddingHorizontal: SIZES.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SIZES.lg,
    marginBottom: SIZES.sm,
    ...SHADOWS.small,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  menuText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text.primary,
    fontWeight: '500',
  },
  menuBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBadgeText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginRight: SIZES.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xxl,
    borderRadius: 12,
    paddingVertical: SIZES.lg,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#EF4444',
    marginLeft: SIZES.sm,
  },
  seedButton: {
    backgroundColor: COLORS.success,
    marginHorizontal: SIZES.xl,
    marginTop: SIZES.xl,
    borderRadius: 12,
    paddingVertical: SIZES.lg,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  seedButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;