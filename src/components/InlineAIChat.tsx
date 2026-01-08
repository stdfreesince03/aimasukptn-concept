// src/components/InlineAIChat.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import openAIService from '../services/openai.service';

type Msg = {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
};

type Props = {
    title?: string; // default: Tanya Kak-AI
    collapsedHint?: string; // default subtitle
};

export default function InlineAIChat({
                                         title = 'Tanya Kak-AI',
                                         collapsedHint = 'Klik untuk tanya apa aja',
                                     }: Props) {
    const scrollRef = useRef<ScrollView>(null);

    const [open, setOpen] = useState(false);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const [messages, setMessages] = useState<Msg[]>([
        {
            id: 'm0',
            role: 'assistant',
            content: 'Halo! Tanya apa aja ya 😄',
            timestamp: new Date(),
        },
    ]);

    useEffect(() => {
        if (!open) return;
        // scroll to bottom when opened / new messages
        requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
    }, [open, messages.length]);

    const canSend = useMemo(() => inputText.trim().length > 0 && !isLoading, [inputText, isLoading]);

    const send = async () => {
        const text = inputText.trim();
        if (!text || isLoading) return;

        const userMsg: Msg = {
            id: `u-${Date.now()}`,
            role: 'user',
            content: text,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputText('');
        setIsLoading(true);

        try {
            // build message history in the shape your service expects
            const history = [...messages, userMsg].map((m) => ({
                role: m.role,
                content: m.content,
            }));

            const aiText = await openAIService.chat(history);

            const aiMsg: Msg = {
                id: `a-${Date.now() + 1}`,
                role: 'assistant',
                content: aiText,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiMsg]);
        } catch (e) {
            const errMsg: Msg = {
                id: `e-${Date.now() + 2}`,
                role: 'assistant',
                content: 'Maaf, error dulu. Coba lagi ya.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.wrap}>
            {/* Header */}
            <TouchableOpacity style={styles.header} onPress={() => setOpen((v) => !v)} activeOpacity={0.85}>
                <View style={styles.headerLeft}>
                    <View style={styles.badge}>
                        <FontAwesome5 name="robot" size={14} color={COLORS.white} />
                    </View>
                    <View>
                        <Text style={styles.title}>{title}</Text>
                        <Text style={styles.subtitle}>{open ? 'Tutup chat' : collapsedHint}</Text>
                    </View>
                </View>

                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={COLORS.text.secondary} />
            </TouchableOpacity>

            {/* Body */}
            {open && (
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <View style={styles.body}>
                        <ScrollView
                            ref={scrollRef}
                            style={styles.chatBox}
                            contentContainerStyle={{ paddingBottom: 12 }}
                            showsVerticalScrollIndicator={false}
                        >
                            {messages.map((m) => (
                                <View
                                    key={m.id}
                                    style={[
                                        styles.bubble,
                                        m.role === 'user' ? styles.userBubble : styles.aiBubble,
                                    ]}
                                >
                                    <Text style={[styles.bubbleText, m.role === 'user' ? styles.userText : styles.aiText]}>
                                        {m.content}
                                    </Text>
                                </View>
                            ))}

                            {isLoading && (
                                <View style={[styles.bubble, styles.aiBubble, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
                                    <ActivityIndicator color={COLORS.primary} />
                                    <Text style={[styles.bubbleText, styles.aiText]}>Kak-AI lagi mikir…</Text>
                                </View>
                            )}
                        </ScrollView>

                        <View style={styles.composer}>
                            <TextInput
                                value={inputText}
                                onChangeText={setInputText}
                                placeholder="Tanya di sini…"
                                placeholderTextColor={COLORS.text.secondary}
                                style={styles.input}
                                multiline
                            />
                            <TouchableOpacity
                                style={[styles.sendBtn, !canSend && styles.sendBtnDisabled]}
                                onPress={send}
                                activeOpacity={0.85}
                                disabled={!canSend}
                            >
                                <Ionicons name="send" size={18} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: {
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray[200],
    },
    header: {
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    badge: {
        width: 30,
        height: 30,
        borderRadius: 10,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: { fontSize: 14, fontWeight: '800', color: COLORS.text.primary },
    subtitle: { fontSize: 12, color: COLORS.text.secondary, marginTop: 2 },

    body: { paddingHorizontal: SIZES.xl, paddingBottom: SIZES.lg },

    chatBox: {
        maxHeight: 220, // ✅ “smaller chat” under video
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.gray[200],
        padding: 12,
        backgroundColor: COLORS.white,
        ...SHADOWS.small,
    },
    bubble: {
        maxWidth: '85%',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 14,
        marginTop: 8,
    },
    aiBubble: { alignSelf: 'flex-start', backgroundColor: COLORS.gray[100] },
    userBubble: { alignSelf: 'flex-end', backgroundColor: COLORS.primary },

    bubbleText: { fontSize: 13, lineHeight: 18 },
    aiText: { color: COLORS.text.primary },
    userText: { color: COLORS.white, fontWeight: '600' },

    composer: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginTop: 10 },
    input: {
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
    sendBtn: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendBtnDisabled: { backgroundColor: COLORS.gray[300] },
});