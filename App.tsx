import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from './src/constants/theme';

// Auth Context
import { AuthProvider, useAuth } from './src/contexts/AuthContext';

// Auth Screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

// Main App Screens
import HomeScreen from './src/screens/HomeScreen';
import BelajarScreen from './src/screens/BelajarScreen';
import TryoutScreen from './src/screens/TryoutScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ChatAIScreen from './src/screens/ChatAIScreen';
import MateriScreen from './src/screens/MateriScreen';
import MateriContentScreen from './src/screens/MateriContentScreen';
import MateriContentPlayScreen from './src/screens/MateriContentPlayScreen';
import BankSoalScreen from './src/screens/BankSoalScreen';
import BankSoalContentScreen from './src/screens/BankSoalContentScreen';
import LatSoalScreen from './src/screens/LatSoalScreen';
import LatSoalPlayScreen from './src/screens/LatSoalPlayScreen';
import TryoutContentScreen from './src/screens/TryoutContentScreen';
import TryoutPlayScreen from './src/screens/TryoutPlayScreen';
import TryoutResultScreen from './src/screens/TryoutResultScreen';
import TryoutPembahasanScreen from './src/screens/TryoutPembahasanScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator<any>();

// AI Bot Floating Button
const AIBotButton = ({ onPress }: { onPress: () => void }) => (
    <TouchableOpacity style={styles.aiBotButton} onPress={onPress}>
        <View style={styles.aiBotGradient}>
            <Ionicons name="sparkles" size={28} color={COLORS.white} />
        </View>
    </TouchableOpacity>
);

// Bottom Tab Navigator
function BottomTabs() {
    const [showAIModal, setShowAIModal] = useState(false);

    return (
        <>
            <Tab.Navigator
                screenOptions={{
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: COLORS.gray[400],
                    tabBarStyle: {
                        height: 60,
                        paddingBottom: 8,
                        paddingTop: 8,
                        borderTopWidth: 1,
                        borderTopColor: COLORS.gray[200],
                    },
                    headerShown: false,
                }}
            >
                <Tab.Screen
                    name="HomeTab"
                    component={HomeScreen}
                    options={{
                        tabBarLabel: 'Home',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="home" size={size} color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="BelajarTab"
                    component={BelajarScreen}
                    options={{
                        tabBarLabel: 'Belajar',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="book" size={size} color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="AIBot"
                    component={View}
                    listeners={{
                        tabPress: (e) => {
                            e.preventDefault();
                            setShowAIModal(true);
                        },
                    }}
                    options={{
                        tabBarLabel: '',
                        tabBarIcon: () => <AIBotButton onPress={() => setShowAIModal(true)} />,
                    }}
                />
                <Tab.Screen
                    name="TryoutTab"
                    component={TryoutScreen}
                    options={{
                        tabBarLabel: 'Tryout',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="document-text" size={size} color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="ProfileTab"
                    component={ProfileScreen}
                    options={{
                        tabBarLabel: 'Profil',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="person" size={size} color={color} />
                        ),
                    }}
                />
            </Tab.Navigator>
            {showAIModal && <ChatAIScreen onClose={() => setShowAIModal(false)} />}
        </>
    );
}

// Main Navigator with Auth Logic
function RootNavigator() {
    const { user, loading } = useAuth();

    // Show loading spinner while checking auth state
    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {user ? (
                // ✅ User is authenticated - Show main app
                <>
                    <Stack.Screen name="Main" component={BottomTabs} />
                    <Stack.Screen name="Materi" component={MateriScreen} />
                    <Stack.Screen name="MateriContent" component={MateriContentScreen} />
                    <Stack.Screen name="MateriContentPlay" component={MateriContentPlayScreen} />
                    <Stack.Screen name="BankSoal" component={BankSoalScreen} />
                    <Stack.Screen name="BankSoalContent" component={BankSoalContentScreen} />
                    <Stack.Screen name="LatSoal" component={LatSoalScreen} />
                    <Stack.Screen name="LatSoalPlay" component={LatSoalPlayScreen} />
                    <Stack.Screen name="Progress" component={ProgressScreen} />
                    <Stack.Screen name="Tryout" component={TryoutScreen} />
                    <Stack.Screen name="TryoutContent" component={TryoutContentScreen} />
                    <Stack.Screen name="TryoutPlay" component={TryoutPlayScreen} />
                    <Stack.Screen name="TryoutResult" component={TryoutResultScreen} />
                    <Stack.Screen name="TryoutPembahasan" component={TryoutPembahasanScreen} />
                </>
            ) : (
                // ❌ User is not authenticated - Show auth screens
                <>
                    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            )}
        </Stack.Navigator>
    );
}

// Main App Component with AuthProvider
export default function App() {
    return (
        <AuthProvider>
            <NavigationContainer>
                <RootNavigator />
            </NavigationContainer>
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    aiBotButton: {
        position: 'absolute',
        bottom: 20,
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    aiBotGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
