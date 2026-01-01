import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Note: In a real app, ensure API_KEY is set. For this demo, we handle missing keys gracefully in the UI.

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const askAiTutor = async (prompt: string, context: string): Promise<string> => {
  if (!ai) {
    return "Maaf, fitur AI belum dikonfigurasi (API Key hilang). Namun, saya bisa membantu menjelaskan bahwa materi ini dirancang untuk meningkatkan kompetensi guru.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = "Kamu adalah asisten instruktur pelatihan guru yang ramah, bijaksana, dan memotivasi. Jawab pertanyaan guru dengan bahasa yang sopan, mudah dipahami, dan relevan dengan konteks materi pendidikan.";
    
    const fullPrompt = `Konteks Materi Saat Ini: ${context}\n\nPertanyaan Guru: ${prompt}`;

    const response = await ai.models.generateContent({
      model,
      contents: fullPrompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for chat
      }
    });

    return response.text || "Maaf, saya tidak dapat menghasilkan jawaban saat ini.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten pintar. Silakan coba lagi nanti.";
  }
};