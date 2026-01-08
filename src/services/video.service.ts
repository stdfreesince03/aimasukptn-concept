import { db } from '../config/firebase.config';
import {
    collection,
    doc,
    getDocs,
    getDoc,
    query,
    where,
} from 'firebase/firestore';

export interface Subject {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
    videoCount: number;
    moduleCount: number;
    order: number;
}

export interface Module {
    id: string;
    subjectId: string;
    number: number;
    title: string;
    description: string;
    videoCount: number;
    totalDuration: number;
    order: number;
}

export interface Video {
    id: string;
    moduleId: string;
    subjectId: string;
    number: number;
    title: string;
    description: string;
    instructor: string;
    duration: string;
    durationSeconds: number;
    thumbnailUrl: string;
    videoUrl: string;
    videoId: string;
    embedUrl: string;
    rating: number;
    views: number;
    isPremium: boolean;
    order: number;
}

class VideoService {
    // Get all subjects - CLIENT SIDE SORT
    async getSubjects(): Promise<Subject[]> {
        try {
            const snapshot = await getDocs(collection(db, 'subjects'));
            const subjects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subject));

            // Sort client-side
            subjects.sort((a, b) => a.order - b.order);

            return subjects;
        } catch (error) {
            console.error('Error getting subjects:', error);
            throw error;
        }
    }

    // Get single subject
    async getSubject(subjectId: string): Promise<Subject | null> {
        try {
            const docRef = doc(db, 'subjects', subjectId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as Subject;
            }
            return null;
        } catch (error) {
            console.error('Error getting subject:', error);
            throw error;
        }
    }

    // Get modules by subject - CLIENT SIDE SORT
    async getModulesBySubject(subjectId: string): Promise<Module[]> {
        try {
            const q = query(
                collection(db, 'modules'),
                where('subjectId', '==', subjectId)
            );
            const snapshot = await getDocs(q);
            const modules = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Module));

            // Sort client-side
            modules.sort((a, b) => a.order - b.order);

            return modules;
        } catch (error) {
            console.error('Error getting modules:', error);
            throw error;
        }
    }

    // Get videos by subject - CLIENT SIDE SORT
    async getVideosBySubject(subjectId: string): Promise<Video[]> {
        try {
            const q = query(
                collection(db, 'videos'),
                where('subjectId', '==', subjectId)
            );
            const snapshot = await getDocs(q);
            const videos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));

            // Sort client-side
            videos.sort((a, b) => a.order - b.order);

            return videos;
        } catch (error) {
            console.error('Error getting videos:', error);
            throw error;
        }
    }

    // Get videos by module - CLIENT SIDE SORT
    async getVideosByModule(moduleId: string): Promise<Video[]> {
        try {
            const q = query(
                collection(db, 'videos'),
                where('moduleId', '==', moduleId)
            );
            const snapshot = await getDocs(q);
            const videos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));

            // Sort client-side
            videos.sort((a, b) => a.order - b.order);

            return videos;
        } catch (error) {
            console.error('Error getting videos by module:', error);
            throw error;
        }
    }

    // Search videos - CLIENT SIDE FILTERING
    async searchVideos(searchTerm: string, subjectId?: string): Promise<Video[]> {
        try {
            let q;
            if (subjectId) {
                q = query(
                    collection(db, 'videos'),
                    where('subjectId', '==', subjectId)
                );
            } else {
                q = query(collection(db, 'videos'));
            }

            const snapshot = await getDocs(q);
            const allVideos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));

            // Client-side filtering
            const searchLower = searchTerm.toLowerCase();
            return allVideos.filter(video =>
                video.title.toLowerCase().includes(searchLower) ||
                video.description.toLowerCase().includes(searchLower) ||
                video.instructor.toLowerCase().includes(searchLower)
            );
        } catch (error) {
            console.error('Error searching videos:', error);
            throw error;
        }
    }

    // Get single video
    async getVideo(videoId: string): Promise<Video | null> {
        try {
            const docRef = doc(db, 'videos', videoId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as Video;
            }
            return null;
        } catch (error) {
            console.error('Error getting video:', error);
            throw error;
        }
    }
}

export default new VideoService();