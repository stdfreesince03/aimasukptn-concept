import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase.config';
import authService from '../services/auth.service';

interface UserProfile {
    id: string;
    email: string;
    fullName: string;
    avatar: string | null;
    isPremium: boolean;
    stats: {
        totalVideosWatched: number;
        totalQuestionsCompleted: number;
        currentStreak: number;
        averageAccuracy: number;
    };
    preferences: {
        darkMode: boolean;
        notifications: boolean;
        language: string;
    };
    targetUniversities: string[];
}

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, fullName: string) => Promise<void>;
    logout: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen to auth state changes
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            console.log('🔄 Auth state changed:', user?.uid || 'logged out');
            setUser(user);

            if (user) {
                // Fetch user profile from Firestore
                try {
                    const profile = await authService.getUserProfile(user.uid);
                    setUserProfile(profile);
                    console.log('✅ Profile loaded:', profile?.fullName);
                } catch (error) {
                    console.error('Failed to fetch profile:', error);
                }
            } else {
                setUserProfile(null);
            }

            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const login = async (email: string, password: string) => {
        await authService.login(email, password);
        // Auth state listener will handle user & profile update
    };

    const register = async (email: string, password: string, fullName: string) => {
        await authService.register(email, password, fullName);
        // Auth state listener will handle user & profile update
    };

    const logout = async () => {
        await authService.logout();
        // Auth state listener will handle clearing user & profile
    };

    const refreshProfile = async () => {
        if (user) {
            const profile = await authService.getUserProfile(user.uid);
            setUserProfile(profile);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            userProfile,
            loading,
            login,
            register,
            logout,
            refreshProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};