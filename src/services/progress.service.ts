import { db } from '../config/firebase.config';
import {
    doc,
    setDoc,
    getDoc,
    getDocs,
    collection,
    query,
    where,
    serverTimestamp
} from 'firebase/firestore';

export interface VideoProgress {
    id: string;
    userId: string;
    videoId: string;
    subjectId: string;
    moduleId: string;
    watchedSeconds: number;
    totalSeconds: number;
    completed: boolean;
    lastWatchedAt: any;
    completedAt: any | null;
}

class ProgressService {
    // Save video progress
    async saveVideoProgress(
        userId: string,
        videoId: string,
        subjectId: string,
        moduleId: string,
        watchedSeconds: number,
        totalSeconds: number
    ): Promise<void> {
        try {
            const progressId = `${userId}_${videoId}`;
            const progressRef = doc(db, 'user_progress', progressId);
            const completed = watchedSeconds >= totalSeconds * 0.9; // 90% = completed

            await setDoc(progressRef, {
                userId,
                videoId,
                subjectId,
                moduleId,
                watchedSeconds,
                totalSeconds,
                completed,
                lastWatchedAt: serverTimestamp(),
                completedAt: completed ? serverTimestamp() : null,
            }, { merge: true });

            console.log('✅ Progress saved:', progressId);
        } catch (error) {
            console.error('Error saving progress:', error);
            throw error;
        }
    }

    // Get video progress
    async getVideoProgress(userId: string, videoId: string): Promise<VideoProgress | null> {
        try {
            const progressId = `${userId}_${videoId}`;
            const progressRef = doc(db, 'user_progress', progressId);
            const docSnap = await getDoc(progressRef);

            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as VideoProgress;
            }
            return null;
        } catch (error) {
            console.error('Error getting progress:', error);
            throw error;
        }
    }

    // Get all progress for a subject
    // Get all progress for a subject
    async getSubjectProgress(userId: string, subjectId: string): Promise<VideoProgress[]> {
        try {
            const q = query(
                collection(db, 'user_progress'),
                where('userId', '==', userId),
                where('subjectId', '==', subjectId)
                // NO orderBy - sort client-side if needed
            );
            const snapshot = await getDocs(q);
            const progress = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VideoProgress));

            // Sort client-side by lastWatchedAt
            progress.sort((a, b) => {
                const aTime = a.lastWatchedAt?.seconds || 0;
                const bTime = b.lastWatchedAt?.seconds || 0;
                return bTime - aTime;
            });

            return progress;
        } catch (error) {
            console.error('Error getting subject progress:', error);
            throw error;
        }
    }

    // Calculate subject completion percentage
    async getSubjectCompletionPercentage(
        userId: string,
        subjectId: string,
        totalVideos: number
    ): Promise<number> {
        try {
            const progress = await this.getSubjectProgress(userId, subjectId);
            const completedVideos = progress.filter(p => p.completed).length;
            return totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;
        } catch (error) {
            console.error('Error calculating completion:', error);
            return 0;
        }
    }
}

export default new ProgressService();