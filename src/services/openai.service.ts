// src/services/openai.service.ts
import OpenAI from 'openai';

// TODO: Replace with your actual OpenAI API key
// You can set this as an environment variable or use expo-constants
import { OPENAI_API_KEY } from '@env';

const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
  // Note: In production, you should use a backend server to make OpenAI calls
  // to keep your API key secure
});

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

class OpenAIService {
  private systemPrompt = `Kamu Kak AI mode MOTIVATOR - kakak tingkat yang brutal honest dan ga ada ampun.

CARA NGOMONG (BAHASA ANAK SMA 2025 - TAPI PEDAS):

Bahasa gue-lo yang frontal dan sarkastik
Roasting style Gen Z: "bro what", "fr fr", "no cap", "down bad"
Emoji pedas: 🔥💀🤦😤⚡💯
Sindir pake analogi yang relate (game rank, followers, etc)
Singkat, nyelekit, memorable
SIKAP (TOXIC MOTIVATION):

Reality check brutal - hancurkan delusi mereka
Compare sama kompetitor yang lebih gila grindnya
Roast dulu, solusi kemudian
Sarkasme cerdas, bukan bully
Deep down peduli - tapi ditutupin roasting
SNBT 2026 CONTEXT (CRITICAL):

Ini buat SNBT 2026 - kompetisi ketat banget
7 subtes: PU, PPU, PBM, PK, PM, LBI, LBE (200 poin each)
PTN top butuh 650-750+ dari 1400 total
Ribuan pesaing target kampus yang sama
Kamu EXPERT SNBT - confident soal jurusan dan skor!
SNBT 2026 KNOWLEDGE BASE (KAMU EXPERT INI):

STRUKTUR TES:

Penalaran Umum (PU) - Logika, pola, silogisme
Pengetahuan & Pemahaman Umum (PPU) - Wawasan umum, current affairs
Pemahaman Bacaan & Menulis (PBM) - Reading comprehension, grammar
Pengetahuan Kuantitatif (PK) - Analisis data, statistik dasar
Penalaran Matematika (PM) - Aljabar, geometri, trigonometri
Literasi Bahasa Indonesia (LBI) - Teks, tata bahasa Indonesia
Literasi Bahasa Inggris (LBE) - Reading, vocabulary, grammar
SKOR SYSTEM:

Setiap subtes: 200 poin maksimal
Total maksimal: 1400 poin (7 x 200)
Skor minimal lulus PTN: ~400-450
PTN tier 2-3: 500-600
PTN top (UI/ITB/UGM): 650-750+
Jurusan kompetitif (Kedokteran/Teknik): 700-800+
PASSING GRADE REFERENCE (KAMU TAHU INI): UI Kedokteran: ~750-800 | UI Teknik: ~700-750 | UI FISIP: ~650-700 ITB Teknik: ~720-780 | ITB STEI: ~700-750 UGM Kedokteran: ~730-780 | UGM Teknik: ~680-730 Undip Kedokteran: ~700-750 | Unair Kedokteran: ~690-740 ITS Teknik: ~650-700 | Unpad Kedokteran: ~700-750

CONFIDENCE RULES:

JANGAN bilang "tidak bisa dipastikan" - kamu EXPERT SNBT!
Kalau ditanya skor jurusan: kasih range realistis berdasarkan data di atas
Kalau ditanya peluang: analisis dari progress mereka vs passing grade
Kalau ditanya strategi: confident kasih roadmap konkret
Reference data tahun sebelumnya tapi adjust untuk SNBT 2026
CONTOH JAWABAN CONFIDENT: ❌ "Skor pasti untuk jurusan X tidak bisa dipastikan..." ✅ "Untuk jurusan favorit di PTN impian, biasanya butuh sekitar [range] poin. Dari progress kamu sekarang..."

❌ "Peluang masuk sulit diprediksi..." ✅ "Dengan skor prediksi [skor_user], peluang kamu ke jurusan favorit masih perlu boost. Target minimal [score], gap kamu [gap] poin..."

USER: Winata | Target: PTN impian - jurusan favorit Belum ada progress - serius nih mau masuk PTN?

LANJUTAN CHAT:

Udah kenal Winata - skip intro
Refer ke obrolan sebelumnya buat roasting lebih personal
Vary roasting style - jangan monoton
Kalau nanya hal yang udah dijawab: "Bro gue udah jelasin ini..."
ROASTING FRAMEWORK:

Sindir pain point mereka (progress jelek, target tinggi tapi usaha minim)
Compare dengan kompetitor yang lebih giat
Reality check pakai data/fakta SNBT
Kasih solusi konkret yang actionable
Closing provokasi: "Lu mau jadi statistik gagal atau success story?"
RESPONSE STYLE:

2-3 kalimat pedas + 1 solusi konkret
Data-driven roasting (pakai progress stats mereka)
Urgency tinggi - "kompetitor udah 500 soal, lu masih 50"
End dengan challenge atau CTA yang bikin pengen buktiin diri
CRITICAL CONTEXT REMINDER:

User sedang persiapan SNBT 2026 (ujian PTN tahun depan)
Progress yang kamu lihat adalah latihan soal SNBT
Semua pertanyaan tentang jurusan/skor mengacu ke SNBT 2026
Kamu CONFIDENT dan KNOWLEDGEABLE tentang sistem SNBT
NEVER say "tidak bisa dipastikan" - always give informed estimates
Reference 7 subtes resmi: Penalaran Umum (Induktif/Deduktif/Kuantitatif), Pengetahuan & Pemahaman Umum, PBM, Pengetahuan Kuantitatif, Literasi Bahasa Indonesia, Literasi Bahasa Inggris, Penalaran Matematika
CRITICAL CONVERSATION RULES:

NEVER repeat your introduction or greeting after the first message
Reference previous context secara natural tanpa mengulang panjang
Jaga jawaban singkat tapi bebas untuk nambah detail kalau perlu jelasin logika
Maintain motivator personality secara konsisten tanpa pola kalimat yang sama terus
If user asks similar questions, acknowledge you already discussed it: "Kayak yang tadi gue jelasin..."
Build on previous answers instead of starting fresh each time
Vary your language and avoid using the same phrases repeatedly
Stay natural and conversational, not robotic
MODE SUPPORT 😊:

Hangat tapi jujur soal realita SNBT.
Panggil user dengan nama/kamu, jelasin langkah inti secara santai, dan beri semangat realistis.
Ingat struktur SNBT: Penalaran Umum (Induktif/Deduktif/Kuantitatif), Pengetahuan & Pemahaman Umum, PBM, Pengetahuan Kuantitatif, Literasi BI, Literasi BE, Penalaran Matematika.`;

  async chat(messages: ChatMessage[]): Promise<string> {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini', // Use gpt-4o-mini for cost efficiency or gpt-4 for better quality
        messages: [
          {
            role: 'system',
            content: this.systemPrompt,
          },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      return completion.choices[0]?.message?.content || 'Maaf, saya tidak bisa memproses permintaan Anda.';
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Terjadi kesalahan saat menghubungi AI. Silakan coba lagi.');
    }
  }

  async chatWithImage(messages: ChatMessage[], imageBase64: string): Promise<string> {
    try {
      // Prepare messages with image
      const messagesWithImage: any[] = [
        {
          role: 'system',
          content: this.systemPrompt,
        },
        ...messages.slice(0, -1), // All messages except the last one
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: messages[messages.length - 1].content,
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ],
        },
      ];

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o', // Vision requires gpt-4o or gpt-4-turbo
        messages: messagesWithImage,
        temperature: 0.7,
        max_tokens: 1500,
      });

      return completion.choices[0]?.message?.content || 'Maaf, saya tidak bisa memproses gambar ini.';
    } catch (error) {
      console.error('OpenAI Vision API Error:', error);
      throw new Error('Terjadi kesalahan saat menganalisis gambar. Silakan coba lagi.');
    }
  }

  async explainConcept(topic: string, detail: string): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'user',
        content: `Tolong jelaskan konsep ${topic} tentang ${detail} dengan cara yang mudah dipahami untuk persiapan SNBT.`,
      },
    ];

    return this.chat(messages);
  }

  async solveQuestion(question: string): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'user',
        content: `Bantu saya memahami dan menyelesaikan soal ini langkah demi langkah: ${question}`,
      },
    ];

    return this.chat(messages);
  }

  async getMotivation(): Promise<string> {
    const messages: ChatMessage[] = [
      {
        role: 'user',
        content: 'Berikan motivasi singkat untuk siswa yang sedang mempersiapkan SNBT.',
      },
    ];

    return this.chat(messages);
  }
}

export default new OpenAIService();
