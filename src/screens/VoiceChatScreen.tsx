// src/screens/VoiceChatScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

interface VoiceChatScreenProps {
  onClose: () => void;
}

const VoiceChatScreen = ({ onClose }: VoiceChatScreenProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  return (
      <Modal
          visible={true}
          animationType="slide"
          presentationStyle="fullScreen"
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
            <View style={styles.headerInfo}>
              <Text style={styles.headerTitle}>Voice Chat</Text>
              <Text style={styles.headerSubtitle}>Bicara dengan AI Tutor</Text>
            </View>
            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="ellipsis-vertical" size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View style={styles.content}>
            {/* AI Avatar */}
            <View style={styles.avatarContainer}>
              <View style={[styles.avatar, isSpeaking && styles.avatarSpeaking]}>
                <Text style={styles.avatarIcon}>🤖</Text>
              </View>
              {isSpeaking && (
                  <View style={styles.soundWaves}>
                    <View style={[styles.wave, styles.wave1]} />
                    <View style={[styles.wave, styles.wave2]} />
                    <View style={[styles.wave, styles.wave3]} />
                  </View>
              )}
            </View>

            {/* Status Text */}
            <View style={styles.statusContainer}>
              <Text style={styles.statusTitle}>
                {isRecording ? 'Mendengarkan...' : isSpeaking ? 'AI Tutor sedang berbicara' : 'Ketuk mic untuk mulai berbicara'}
              </Text>
              <Text style={styles.statusSubtitle}>
                {isRecording ? 'Bicara dengan jelas' : isSpeaking ? 'Tunggu AI selesai berbicara' : 'Tanya soal yang kamu bingung'}
              </Text>
            </View>

            {/* Transcript */}
            {(isRecording || isSpeaking) && (
                <View style={styles.transcriptCard}>
                  <Text style={styles.transcriptLabel}>Transkripsi:</Text>
                  <Text style={styles.transcriptText}>
                    {isRecording
                        ? 'Jelaskan cara menyelesaikan soal integral...'
                        : 'Baik, untuk menyelesaikan soal integral ini, kita perlu menggunakan metode substitusi...'}
                  </Text>
                </View>
            )}
          </View>

          {/* Bottom Controls */}
          <View style={styles.controls}>
            {/* Mic Button */}
            <TouchableOpacity
                style={[styles.micButton, isRecording && styles.micButtonActive]}
                onPress={() => setIsRecording(!isRecording)}
            >
              <MaterialIcons
                  name={isRecording ? "stop" : "mic"}
                  size={40}
                  color={COLORS.white}
              />
            </TouchableOpacity>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="volume-high" size={24} color={COLORS.text.primary} />
                <Text style={styles.actionButtonText}>Speaker</Text>
              </TouchableOpacity>

              <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onClose}
              >
                <MaterialIcons name="keyboard" size={24} color={COLORS.text.primary} />
                <Text style={styles.actionButtonText}>Keyboard</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.xxl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SIZES.xxl,
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.large,
  },
  avatarSpeaking: {
    backgroundColor: COLORS.success,
  },
  avatarIcon: {
    fontSize: 80,
  },
  soundWaves: {
    position: 'absolute',
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wave: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: COLORS.success,
    opacity: 0.3,
  },
  wave1: {
    width: 180,
    height: 180,
    borderRadius: 90,
  },
  wave2: {
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.2,
  },
  wave3: {
    width: 220,
    height: 220,
    borderRadius: 110,
    opacity: 0.1,
  },
  statusContainer: {
    alignItems: 'center',
    marginBottom: SIZES.xxl,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SIZES.sm,
  },
  statusSubtitle: {
    fontSize: 14,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  transcriptCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.xl,
    ...SHADOWS.medium,
  },
  transcriptLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text.secondary,
    marginBottom: SIZES.sm,
  },
  transcriptText: {
    fontSize: 14,
    color: COLORS.text.primary,
    lineHeight: 22,
  },
  controls: {
    paddingHorizontal: SIZES.xxl,
    paddingBottom: 40,
    alignItems: 'center',
  },
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.xxl,
    ...SHADOWS.large,
  },
  micButtonActive: {
    backgroundColor: COLORS.error,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SIZES.xxl,
  },
  actionButton: {
    alignItems: 'center',
    paddingHorizontal: SIZES.lg,
  },
  actionButtonText: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginTop: SIZES.sm,
    fontWeight: '600',
  },
});

export default VoiceChatScreen;