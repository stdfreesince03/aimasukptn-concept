import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    User,
    sendPasswordResetEmail,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase.config';

interface UserProfile {
    id: string;
    email: string;
    fullName: string;
    avatar: string | null;
    isPremium: boolean;
    createdAt: any;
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

class AuthService {
    // Register new user
    async register(email: string, password: string, fullName: string): Promise<User> {
        try {
            console.log('📝 Registering user:', email);

            // Create Firebase Auth user
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Update display name
            await updateProfile(user, { displayName: fullName });

            // Create user profile in Firestore
            const userProfile: UserProfile = {
                id: user.uid,
                email: email.toLowerCase(),
                fullName,
                avatar: null,
                isPremium: false,
                createdAt: serverTimestamp(),
                stats: {
                    totalVideosWatched: 0,
                    totalQuestionsCompleted: 0,
                    currentStreak: 0,
                    averageAccuracy: 0,
                },
                preferences: {
                    darkMode: false,
                    notifications: true,
                    language: 'id',
                },
                targetUniversities: [],
            };

            await setDoc(doc(db, 'users', user.uid), userProfile);

            console.log('✅ User registered:', user.uid);
            return user;
        } catch (error: any) {
            console.error('Registration error:', error);
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    // Login existing user
    async login(email: string, password: string): Promise<User> {
        try {
            console.log('🔑 Logging in user:', email);

            const userCredential = await signInWithEmailAndPassword(
                auth,
                email.toLowerCase(),
                password
            );

            console.log('✅ User logged in:', userCredential.user.uid);
            return userCredential.user;
        } catch (error: any) {
            console.error('Login error:', error);
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    // Logout
    async logout(): Promise<void> {
        try {
            await signOut(auth);
            console.log('✅ User logged out');
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    }

    // Get user profile from Firestore
    async getUserProfile(uid: string): Promise<UserProfile | null> {
        try {
            const userDoc = await getDoc(doc(db, 'users', uid));

            if (userDoc.exists()) {
                return userDoc.data() as UserProfile;
            }

            return null;
        } catch (error) {
            console.error('Get profile error:', error);
            throw error;
        }
    }

    // Update user profile
    async updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
        try {
            await setDoc(doc(db, 'users', uid), data, { merge: true });
            console.log('✅ Profile updated');
        } catch (error) {
            console.error('Update profile error:', error);
            throw error;
        }
    }

    // Reset password
    async resetPassword(email: string): Promise<void> {
        try {
            await sendPasswordResetEmail(auth, email);
            console.log('✅ Password reset email sent');
        } catch (error: any) {
            console.error('Reset password error:', error);
            throw new Error(this.getErrorMessage(error.code));
        }
    }

    // Get current user
    getCurrentUser(): User | null {
        return auth.currentUser;
    }

    // Helper: Convert error codes to user-friendly messages
    private getErrorMessage(errorCode: string): string {
        switch (errorCode) {
            case 'auth/email-already-in-use':
                return 'Email sudah terdaftar';
            case 'auth/invalid-email':
                return 'Email tidak valid';
            case 'auth/weak-password':
                return 'Password terlalu lemah (minimal 6 karakter)';
            case 'auth/user-not-found':
                return 'User tidak ditemukan';
            case 'auth/wrong-password':
                return 'Password salah';
            case 'auth/too-many-requests':
                return 'Terlalu banyak percobaan. Coba lagi nanti';
            case 'auth/network-request-failed':
                return 'Koneksi internet bermasalah';
            default:
                return 'Terjadi kesalahan. Silakan coba lagi.';
        }
    }
}

export default new AuthService();