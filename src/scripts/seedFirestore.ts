import { db } from '../config/firebase.config';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';

// Helper function to extract video ID from YouTube URL
const getYouTubeId = (url: string): string => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/user\/\S+|\/ytscreeningroom\?v=|\/sandalsResorts#\w\/\w\/.*\/))([^\/&\?]{10,12})/);
    return match ? match[1] : '';
};

// Helper to create video object
const createVideo = (
    id: string,
    subjectId: string,
    moduleId: string,
    number: number,
    title: string,
    youtubeUrl: string,
    instructor: string = 'Kak Fauzan',
    isPremium: boolean = false
) => {
    const videoId = getYouTubeId(youtubeUrl);
    return {
        id,
        moduleId,
        subjectId,
        number,
        title,
        description: `Pembahasan lengkap materi ${title} untuk persiapan SNBT 2026`,
        instructor,
        duration: '12:00', // You can update these individually later
        durationSeconds: 720,
        thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        videoUrl: youtubeUrl,
        videoId,
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
        rating: 4.8,
        views: Math.floor(Math.random() * 2000) + 500,
        isPremium,
        order: number,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };
};

// Subjects
const subjects = [
    {
        id: 'penalaran-umum',
        name: 'Penalaran Umum',
        icon: '💡',
        color: '#F97316',
        description: 'Logika dan pemikiran kritis',
        videoCount: 16,
        moduleCount: 4,
        order: 1,
    },
    {
        id: 'pengetahuan-kuantitatif',
        name: 'Pengetahuan Kuantitatif',
        icon: '🔢',
        color: '#3B82F6',
        description: 'Matematika dan penalaran numerik',
        videoCount: 26,
        moduleCount: 6,
        order: 2,
    },
    {
        id: 'literasi-indonesia',
        name: 'Literasi Bahasa Indonesia',
        icon: '📖',
        color: '#10B981',
        description: 'Pemahaman bacaan dan tata bahasa',
        videoCount: 18,
        moduleCount: 4,
        order: 3,
    },
    {
        id: 'literasi-inggris',
        name: 'Literasi Bahasa Inggris',
        icon: '🌍',
        color: '#8B5CF6',
        description: 'Reading comprehension dan grammar',
        videoCount: 18,
        moduleCount: 4,
        order: 4,
    },
    {
        id: 'pemahaman-bacaan',
        name: 'Pemahaman Bacaan & Menulis',
        icon: '✍️',
        color: '#EC4899',
        description: 'Kemampuan membaca dan menulis',
        videoCount: 17,
        moduleCount: 4,
        order: 5,
    },
    {
        id: 'pengetahuan-umum',
        name: 'Pengetahuan Umum',
        icon: '🌐',
        color: '#F59E0B',
        description: 'Wawasan dan pengetahuan umum',
        videoCount: 6,
        moduleCount: 2,
        order: 6,
    },
];

// Modules
const modules = [
    // Penalaran Umum
    { id: 'pu-1', subjectId: 'penalaran-umum', number: 1, title: 'Logika Dasar', videoCount: 4, order: 1 },
    { id: 'pu-2', subjectId: 'penalaran-umum', number: 2, title: 'Pola & Barisan', videoCount: 4, order: 2 },
    { id: 'pu-3', subjectId: 'penalaran-umum', number: 3, title: 'Analisis Masalah', videoCount: 4, order: 3 },
    { id: 'pu-4', subjectId: 'penalaran-umum', number: 4, title: 'Penalaran Verbal', videoCount: 4, order: 4 },

    // Pengetahuan Kuantitatif
    { id: 'pk-1', subjectId: 'pengetahuan-kuantitatif', number: 1, title: 'Aljabar', videoCount: 5, order: 1 },
    { id: 'pk-2', subjectId: 'pengetahuan-kuantitatif', number: 2, title: 'Geometri', videoCount: 5, order: 2 },
    { id: 'pk-3', subjectId: 'pengetahuan-kuantitatif', number: 3, title: 'Statistika', videoCount: 5, order: 3 },
    { id: 'pk-4', subjectId: 'pengetahuan-kuantitatif', number: 4, title: 'Peluang', videoCount: 5, order: 4 },
    { id: 'pk-5', subjectId: 'pengetahuan-kuantitatif', number: 5, title: 'Aritmatika', videoCount: 3, order: 5 },
    { id: 'pk-6', subjectId: 'pengetahuan-kuantitatif', number: 6, title: 'Kalkulus Dasar', videoCount: 3, order: 6 },

    // Literasi Indonesia
    { id: 'li-1', subjectId: 'literasi-indonesia', number: 1, title: 'Teks & Struktur', videoCount: 5, order: 1 },
    { id: 'li-2', subjectId: 'literasi-indonesia', number: 2, title: 'PUEBI & Ejaan', videoCount: 5, order: 2 },
    { id: 'li-3', subjectId: 'literasi-indonesia', number: 3, title: 'Kata & Kalimat', videoCount: 4, order: 3 },
    { id: 'li-4', subjectId: 'literasi-indonesia', number: 4, title: 'Paragraf & Wacana', videoCount: 4, order: 4 },

    // Literasi Inggris
    { id: 'le-1', subjectId: 'literasi-inggris', number: 1, title: 'Reading Comprehension', videoCount: 5, order: 1 },
    { id: 'le-2', subjectId: 'literasi-inggris', number: 2, title: 'Grammar & Structure', videoCount: 5, order: 2 },
    { id: 'le-3', subjectId: 'literasi-inggris', number: 3, title: 'Vocabulary', videoCount: 4, order: 3 },
    { id: 'le-4', subjectId: 'literasi-inggris', number: 4, title: 'Inference & Context', videoCount: 4, order: 4 },

    // Pemahaman Bacaan
    { id: 'pb-1', subjectId: 'pemahaman-bacaan', number: 1, title: 'Ide Pokok', videoCount: 5, order: 1 },
    { id: 'pb-2', subjectId: 'pemahaman-bacaan', number: 2, title: 'Inferensi', videoCount: 4, order: 2 },
    { id: 'pb-3', subjectId: 'pemahaman-bacaan', number: 3, title: 'Struktur Teks', videoCount: 4, order: 3 },
    { id: 'pb-4', subjectId: 'pemahaman-bacaan', number: 4, title: 'Menulis Efektif', videoCount: 4, order: 4 },

    // Pengetahuan Umum
    { id: 'pg-1', subjectId: 'pengetahuan-umum', number: 1, title: 'Sains & Teknologi', videoCount: 3, order: 1 },
    { id: 'pg-2', subjectId: 'pengetahuan-umum', number: 2, title: 'Sosial & Budaya', videoCount: 3, order: 2 },
];

// Videos - organized by subject
const videos = [
    // PENALARAN UMUM (16 videos)
    ...['IKCHh53ML10', 'Ax1q-wdato4', 'kvcmFMwu9xg', '4q1do98S6QU'].map((id, i) =>
        createVideo(`pu-v${i+1}`, 'penalaran-umum', 'pu-1', i+1, `Logika Dasar - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['2pBCABJcR6I', '092vIw6Ufek', 'BJfhnDeFgjE', 'pTr0KGY-lqI'].map((id, i) =>
        createVideo(`pu-v${i+5}`, 'penalaran-umum', 'pu-2', i+1, `Pola & Barisan - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['60QAJ6C0zSk', '9EdaHbmmeis', '1_tB9HkmVug', 'arJFoRmIvTg'].map((id, i) =>
        createVideo(`pu-v${i+9}`, 'penalaran-umum', 'pu-3', i+1, `Analisis Masalah - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['JxjB68HETsU', 'A4K4ndvNteA', 'QvdVtsNIBeA', 'lcQ59LZlFGM'].map((id, i) =>
        createVideo(`pu-v${i+13}`, 'penalaran-umum', 'pu-4', i+1, `Penalaran Verbal - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),

    // PENGETAHUAN KUANTITATIF (26 videos)
    ...['OhpPtKZ702I', 'j5oA41KFdL8', 'HlZvOtEmtIY', 'K-QlHtpxLvI', 'LqfDiHDatL0'].map((id, i) =>
        createVideo(`pk-v${i+1}`, 'pengetahuan-kuantitatif', 'pk-1', i+1, `Aljabar - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['8qve7ZBH-vU', 'Ih_m_bHuuvM', 'QU8LowTfC_A', 'ypwSyhjHQSI', 'VDsfx-YPptk'].map((id, i) =>
        createVideo(`pk-v${i+6}`, 'pengetahuan-kuantitatif', 'pk-2', i+1, `Geometri - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['wnvFRtSeZKc', 's27-PBlSNa0', '0qLNcYTimGo', 'ejZaWqMzl8Y', 'Kd4tOlUC5_U'].map((id, i) =>
        createVideo(`pk-v${i+11}`, 'pengetahuan-kuantitatif', 'pk-3', i+1, `Statistika - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['n051XI6zSsM', 'rV8PjZ57P5k', 'Md3Edm9RCwE', '0b26kpvEz_A', 'o6aRDtxJiZU'].map((id, i) =>
        createVideo(`pk-v${i+16}`, 'pengetahuan-kuantitatif', 'pk-4', i+1, `Peluang - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['siPr0L7ePr4', 'bDBglJew6oY', 'ZrFS66j8ogU'].map((id, i) =>
        createVideo(`pk-v${i+21}`, 'pengetahuan-kuantitatif', 'pk-5', i+1, `Aritmatika - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['q-ajKV6dn3Y', 'M8a_qrJ-aFc', 'Bjn_pZdcU2M'].map((id, i) =>
        createVideo(`pk-v${i+24}`, 'pengetahuan-kuantitatif', 'pk-6', i+1, `Kalkulus Dasar - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),

    // LITERASI INDONESIA (18 videos)
    ...['yXXQHTfmHkI', 'uOVN2w1aH0A', 'ntSOwQ4aESM', '5J-UuvkpTIo', 'z9tnhPEDSNE'].map((id, i) =>
        createVideo(`li-v${i+1}`, 'literasi-indonesia', 'li-1', i+1, `Teks & Struktur - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['7oEVGzHMyvY', 'mlSgvlJ_P_M', 'iNakSCi-KOE', 'i1eSDWgE04c', 'Nf60rb1VD6I'].map((id, i) =>
        createVideo(`li-v${i+6}`, 'literasi-indonesia', 'li-2', i+1, `PUEBI & Ejaan - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['NLWVqN0eMlc', '3AzRdTbCtyA', 'mxNBI8jqbdI', 'qjSDAYi5Z4g'].map((id, i) =>
        createVideo(`li-v${i+11}`, 'literasi-indonesia', 'li-3', i+1, `Kata & Kalimat - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['i2mBcUv8I0s', 'TcKGam_mF6A', 'zOCFFCPu3oA', 'yx68EHlRNXE'].map((id, i) =>
        createVideo(`li-v${i+15}`, 'literasi-indonesia', 'li-4', i+1, `Paragraf & Wacana - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),

    // LITERASI INGGRIS (18 videos)
    ...['HQ_N8bHFlUM', '_agVO6qO2oI', '-RXPMdVvLlo', 'RUNyiPkIkuQ', 'SCrYlapnWwk'].map((id, i) =>
        createVideo(`le-v${i+1}`, 'literasi-inggris', 'le-1', i+1, `Reading Comprehension - Part ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['O6cdCD6xZwU', 'S9qKTn58Bxc', 'CHXEKGjAy9E', 'CuvoBwEYRdU', 'acvtozNHiV8'].map((id, i) =>
        createVideo(`le-v${i+6}`, 'literasi-inggris', 'le-2', i+1, `Grammar & Structure - Part ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['3Wv-WIfM9dY', 'qafiULKPMgg', 'J8EPwqHRLKE', 'X4LRCWJMWNc'].map((id, i) =>
        createVideo(`le-v${i+11}`, 'literasi-inggris', 'le-3', i+1, `Vocabulary - Part ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['9_2DLfyIucM', 'VTSdaKLpl-k', 'faK265pM0FU', 'avfoS56-MFE'].map((id, i) =>
        createVideo(`le-v${i+15}`, 'literasi-inggris', 'le-4', i+1, `Inference & Context - Part ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),

    // PEMAHAMAN BACAAN (17 videos)
    ...['Fs8RN2QlCPo', 'IfZaqZsGvQc', 'ejwm6xGnQlg', 'NCI-DorwvNY', 'ogCEnUDtGlU'].map((id, i) =>
        createVideo(`pb-v${i+1}`, 'pemahaman-bacaan', 'pb-1', i+1, `Ide Pokok - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['b1o3VBI-qd4', 'jJw-XU0WiBc', 'W62CAdpvPe0', 'd4svxGDm4Hs'].map((id, i) =>
        createVideo(`pb-v${i+6}`, 'pemahaman-bacaan', 'pb-2', i+1, `Inferensi - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['ugkYF1oSmWw', 'LTAplU7G6fU', 'sN794zShgpw', '6bFDtMuTR5U'].map((id, i) =>
        createVideo(`pb-v${i+10}`, 'pemahaman-bacaan', 'pb-3', i+1, `Struktur Teks - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['rzoRQ01aK1M', 'FcJv40qbuPE', 'z1CwZHBRSjQ', 'hSjefpGQZTY'].map((id, i) =>
        createVideo(`pb-v${i+14}`, 'pemahaman-bacaan', 'pb-4', i+1, `Menulis Efektif - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),

    // PENGETAHUAN UMUM (6 videos)
    ...['i2RbHjES0uc', 'FpVQWo9NdsY', 'fDdmWELKGKI'].map((id, i) =>
        createVideo(`pg-v${i+1}`, 'pengetahuan-umum', 'pg-1', i+1, `Sains & Teknologi - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
    ...['RTK-026AiFw', 'AZ4rgbS5cPs', '3DSuZMIIfjw'].map((id, i) =>
        createVideo(`pg-v${i+4}`, 'pengetahuan-umum', 'pg-2', i+1, `Sosial & Budaya - Bagian ${i+1}`, `https://www.youtube.com/watch?v=${id}`)
    ),
];

// Main seed function
export const seedFirestore = async () => {
    try {
        console.log('🌱 Starting Firestore seed...');
        console.log(`📊 Total: ${subjects.length} subjects, ${modules.length} modules, ${videos.length} videos`);

        // Seed subjects
        console.log('\n📚 Seeding subjects...');
        for (const subject of subjects) {
            await setDoc(doc(db, 'subjects', subject.id), subject);
            console.log(`  ✅ ${subject.name}`);
        }

        // Seed modules
        console.log('\n📖 Seeding modules...');
        for (const module of modules) {
            await setDoc(doc(db, 'modules', module.id), {
                ...module,
                description: `Materi ${module.title} untuk persiapan SNBT`,
                totalDuration: module.videoCount * 12, // ~12 min per video
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
            console.log(`  ✅ ${module.title}`);
        }

        // Seed videos
        console.log('\n🎥 Seeding videos...');
        let count = 0;
        for (const video of videos) {
            await setDoc(doc(db, 'videos', video.id), video);
            count++;
            if (count % 10 === 0) {
                console.log(`  📹 ${count}/${videos.length} videos seeded...`);
            }
        }
        console.log(`  ✅ All ${videos.length} videos seeded!`);

        console.log('\n🎉 Firestore seeding completed successfully!');
        console.log('📊 Summary:');
        console.log(`  - ${subjects.length} subjects`);
        console.log(`  - ${modules.length} modules`);
        console.log(`  - ${videos.length} videos`);

        alert('✅ Data berhasil ditambahkan ke Firestore!\n\n' +
            `${subjects.length} subjects\n` +
            `${modules.length} modules\n` +
            `${videos.length} videos`);

        return true;
    } catch (error) {
        console.error('❌ Error seeding Firestore:', error);
        alert('❌ Gagal menambahkan data: ' + error);
        return false;
    }
};