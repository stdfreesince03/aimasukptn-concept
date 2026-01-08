// src/components/AIBotButton.tsx
import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Modal,
  Text,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SHADOWS } from '../constants/theme';
import FontAwesome5 from '@expo/vector-icons/build/FontAwesome5';
import {Ionicons} from "@expo/vector-icons";

const AIBotButton = () => {
  const navigation = useNavigation();
  const [showMenu, setShowMenu] = useState(false);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setShowMenu(!showMenu);
  };

  const navigateToChat = (type: 'text' | 'voice') => {
    setShowMenu(false);
    if (type === 'text') {
      navigation.navigate('ChatAI' as never);
    } else {
      navigation.navigate('VoiceChat' as never);
    }
  };

  return (
    <>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.9}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name={"robot"} style={styles.icon} color={COLORS.white} size={12}></FontAwesome5>
          </View>
          {/* Online indicator */}
          <View style={styles.onlineIndicator} />
        </TouchableOpacity>
      </Animated.View>

      {/* Menu Modal */}
      <Modal visible={showMenu} transparent animationType="fade" onRequestClose={() => setShowMenu(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setShowMenu(false)}>
          <View style={styles.menuContainer}>
            <TouchableOpacity
                style={[styles.menuItem, styles.voiceCallButton]}
                onPress={() => navigateToChat('voice')}
                activeOpacity={0.8}
            >
              <View style={styles.menuIconContainer}>
                <FontAwesome5 name="phone-alt" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Kak-AI VC</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.menuItem, styles.textChatButton]}
                onPress={() => navigateToChat('text')}
                activeOpacity={0.8}
            >
              <View style={styles.menuIconContainer}>
                <FontAwesome5 name="comment-dots" size={20} color="#fff" />
              </View>
              <Text style={styles.menuText}>Kak-AI Chat</Text>
            </TouchableOpacity>

            <View style={styles.menuPointer} />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    zIndex: 999,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.large,
  },
  iconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 32,
  },
  onlineIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.success,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-end',
  },
  menuContainer: {
    position: 'absolute',
    right: 24,
    bottom: 170,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 8,
    ...SHADOWS.large,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 4,
    minWidth: 160,
  },
  voiceCallButton: {
    backgroundColor: COLORS.white,
  },
  textChatButton: {
    backgroundColor: COLORS.white,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  menuPointer: {
    position: 'absolute',
    bottom: -8,
    right: 20,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.white,
  },
});

export default AIBotButton;
