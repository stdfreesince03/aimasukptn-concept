// src/screens/ChatAIScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import openAIService from '../services/openai.service';
import type { ChatMessage } from '../types';
import VoiceChatScreen from './VoiceChatScreen';

interface ChatAIScreenProps {
  onClose: () => void;
}

const ChatAIScreen = ({ onClose }: ChatAIScreenProps) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [showVoiceChat, setShowVoiceChat] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Halo! Ada soal yang bikin bingung hari ini? Kirim foto atau ketik soalnya, nanti aku bantu jelaskan langkah-langkahnya ya. Semangat! 🚀',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      alert('Maaf, kami memerlukan izin akses galeri!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      setSelectedImage(result.assets[0].base64);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() && !selectedImage) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim() || 'Bantu jelaskan gambar ini',
      timestamp: new Date(),
      imageUri: selectedImage || undefined,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    const imageToSend = selectedImage;
    setSelectedImage(null);
    setIsLoading(true);

    try {
      const messageHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      let aiResponse: string;

      if (imageToSend) {
        aiResponse = await openAIService.chatWithImage(
            [...messageHistory, { role: 'user', content: userMessage.content }],
            imageToSend
        );
      } else {
        aiResponse = await openAIService.chat([
          ...messageHistory,
          { role: 'user', content: userMessage.content },
        ]);
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);

      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan. Silakan coba lagi ya! 😊',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // If voice chat is active, show VoiceChatScreen
  if (showVoiceChat) {
    return <VoiceChatScreen onClose={() => setShowVoiceChat(false)} />;
  }

  return (
      <Modal
          visible={true}
          animationType="slide"
          presentationStyle="fullScreen"
      >
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.backButton}>
              <Ionicons name="close" size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
            <View style={styles.headerInfo}>
              <View style={styles.botAvatar}>
                <Text style={styles.botAvatarIcon}>🤖</Text>
              </View>
              <View>
                <Text style={styles.headerTitle}>AI Tutor</Text>
                <View style={styles.statusContainer}>
                  <View style={styles.onlineIndicator} />
                  <Text style={styles.statusText}>Selalu Aktif • PTN Expert</Text>
                </View>
              </View>
            </View>

            {/* Voice Chat Toggle Button */}
            <TouchableOpacity
                style={styles.voiceButton}
                onPress={() => setShowVoiceChat(true)}
            >
              <MaterialIcons name="mic" size={24} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="ellipsis-vertical" size={24} color={COLORS.text.primary} />
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
              ref={scrollViewRef}
              style={styles.messagesContainer}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
          >
            <Text style={styles.dateLabel}>Hari ini</Text>

            {messages.map((message) => (
                <View key={message.id}>
                  {message.role === 'assistant' ? (
                      <View style={styles.assistantMessageContainer}>
                        <View style={styles.assistantAvatar}>
                          <Text style={styles.assistantAvatarIcon}>🤖</Text>
                        </View>
                        <View style={styles.assistantBubble}>
                          <Text style={styles.assistantText}>{message.content}</Text>
                          <Text style={styles.messageTime}>{formatTime(message.timestamp)}</Text>
                        </View>
                      </View>
                  ) : (
                      <View style={styles.userMessageContainer}>
                        <View style={styles.userBubble}>
                          {message.imageUri && (
                              <Image
                                  source={{ uri: `data:image/jpeg;base64,${message.imageUri}` }}
                                  style={styles.messageImage}
                              />
                          )}
                          <Text style={styles.userText}>{message.content}</Text>
                          <Text style={styles.messageTimeUser}>{formatTime(message.timestamp)}</Text>
                        </View>
                      </View>
                  )}
                </View>
            ))}

            {isLoading && (
                <View style={styles.loadingContainer}>
                  <View style={styles.assistantAvatar}>
                    <Text style={styles.assistantAvatarIcon}>🤖</Text>
                  </View>
                  <View style={styles.loadingBubble}>
                    <ActivityIndicator color={COLORS.primary} />
                    <Text style={styles.loadingText}>AI sedang berpikir...</Text>
                  </View>
                </View>
            )}
          </ScrollView>

          {/* Input Area */}
          <View style={styles.inputContainer}>
            {selectedImage && (
                <View style={styles.imagePreview}>
                  <Image
                      source={{ uri: `data:image/jpeg;base64,${selectedImage}` }}
                      style={styles.previewImage}
                  />
                  <TouchableOpacity
                      style={styles.removeImageButton}
                      onPress={() => setSelectedImage(null)}
                  >
                    <Ionicons name="close" size={16} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
            )}

            <View style={styles.inputRow}>
              <TouchableOpacity style={styles.attachButton} onPress={pickImage}>
                <Ionicons name="image" size={24} color={COLORS.primary} />
              </TouchableOpacity>

              <TextInput
                  style={styles.input}
                  placeholder="Ketik pesan..."
                  placeholderTextColor={COLORS.text.light}
                  value={inputText}
                  onChangeText={setInputText}
                  multiline
                  maxLength={500}
              />

              <TouchableOpacity
                  style={[styles.sendButton, (!inputText.trim() && !selectedImage) && styles.sendButtonDisabled]}
                  onPress={handleSendMessage}
                  disabled={!inputText.trim() && !selectedImage || isLoading}
              >
                <Ionicons name="send" size={20} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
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
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: SIZES.sm,
  },
  botAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  botAvatarIcon: {
    fontSize: 24,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.sm,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: SIZES.lg,
  },
  dateLabel: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.text.secondary,
    marginVertical: SIZES.lg,
  },
  assistantMessageContainer: {
    flexDirection: 'row',
    marginBottom: SIZES.lg,
    alignItems: 'flex-start',
  },
  assistantAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  assistantAvatarIcon: {
    fontSize: 20,
  },
  assistantBubble: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderTopLeftRadius: 4,
    padding: SIZES.md,
    maxWidth: '75%',
  },
  assistantText: {
    fontSize: 14,
    color: COLORS.text.primary,
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 10,
    color: COLORS.text.secondary,
    marginTop: SIZES.sm,
  },
  userMessageContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: SIZES.lg,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    borderTopRightRadius: 4,
    padding: SIZES.md,
    maxWidth: '75%',
  },
  userText: {
    fontSize: 14,
    color: COLORS.white,
    lineHeight: 20,
  },
  messageTimeUser: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: SIZES.sm,
    textAlign: 'right',
  },
  messageImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: SIZES.sm,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SIZES.md,
  },
  loadingText: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginLeft: SIZES.md,
  },
  inputContainer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
  },
  imagePreview: {
    marginBottom: SIZES.md,
    position: 'relative',
  },
  previewImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  attachButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.gray[100],
    borderRadius: 22,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    fontSize: 14,
    color: COLORS.text.primary,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SIZES.md,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.gray[300],
  },
});

export default ChatAIScreen;