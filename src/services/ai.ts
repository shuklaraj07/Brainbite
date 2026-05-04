import { GoogleGenAI, Modality, ThinkingLevel, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateQuiz(subject: string, chapter: string, classLevel: string) {
  const prompt = `Generate a 5-question multiple-choice quiz for CBSE Class ${classLevel} ${subject} chapter: "${chapter}". 
  
  For each question:
  - Provide 4 options.
  - Specify the correct answer index (0-3).
  - Include a brief explanation of why the answer is correct.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });
    
    if (response.text) {
      return JSON.parse(response.text);
    }
    return [];
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
}

export async function generateNotes(subject: string, chapter: string, classLevel: string) {
  const prompt = `Generate concise yet comprehensive educational notes for CBSE Class ${classLevel} ${subject} chapter: "${chapter}". 
  
  Structure:
  1. # ${chapter} - Overview
  2. ## Introduction (Brief)
  3. ## Key Concepts & Definitions (Bullet points)
  4. ## Detailed Explanations (Step-by-step)
  5. ## Formulas & Equations (If applicable)
  6. ## Summary
  
  Keep it focused and high-quality for quick learning.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
      }
    });
    return response.text || "Failed to generate notes. Please try again.";
  } catch (error) {
    console.error("Error generating notes:", error);
    return "Error generating content. Please check your connection or API key.";
  }
}

export async function generatePodcastScript(subject: string, chapter: string, classLevel: string, language: 'en' | 'hi' = 'en') {
  const isHindi = language === 'hi';
  const prompt = `Create a short, engaging educational podcast script (approx 200 words) for CBSE Class ${classLevel} ${subject} chapter: "${chapter}". 
  
  - Language: ${isHindi ? 'Hindi (Hinglish is also okay for technical terms)' : 'English'}
  - Start with: "${isHindi ? 'Brainbite में आपका स्वागत है।' : 'Welcome to Brainbite.'}"
  - Explain 2-3 core ideas clearly.
  - End with an encouraging closing.
  
  Tone: Enthusiastic and conversational.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
      }
    });
    return response.text || "Welcome to Brainbite. Today we're exploring " + chapter;
  } catch (error) {
    console.error("Error generating script:", error);
    return "Welcome to Brainbite. Let's dive into " + chapter;
  }
}

function createWavHeader(dataLength: number) {
  const sampleRate = 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const buffer = new ArrayBuffer(44);
  const view = new DataView(buffer);

  // RIFF identifier
  view.setUint32(0, 0x52494646, false); // "RIFF"
  // file length
  view.setUint32(4, 36 + dataLength, true);
  // RIFF type
  view.setUint32(8, 0x57415645, false); // "WAVE"
  // format chunk identifier
  view.setUint32(12, 0x666d7420, false); // "fmt "
  // format chunk length
  view.setUint32(16, 16, true);
  // sample format (raw)
  view.setUint16(20, 1, true);
  // channel count
  view.setUint16(22, numChannels, true);
  // sample rate
  view.setUint32(24, sampleRate, true);
  // byte rate
  view.setUint32(28, byteRate, true);
  // block align
  view.setUint16(32, blockAlign, true);
  // bits per sample
  view.setUint16(34, bitsPerSample, true);
  // data chunk identifier
  view.setUint32(36, 0x64617461, false); // "data"
  // data chunk length
  view.setUint32(40, dataLength, true);

  return new Uint8Array(buffer);
}

export async function generateAudio(text: string) {
  try {
    const truncatedText = text.slice(0, 2000);
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: truncatedText }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const part = candidate?.content?.parts?.find(p => p.inlineData);
    const base64Audio = part?.inlineData?.data;
    
    if (base64Audio) {
      // Convert base64 to binary
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Add WAV header
      const header = createWavHeader(len);
      const wavBytes = new Uint8Array(header.length + bytes.length);
      wavBytes.set(header, 0);
      wavBytes.set(bytes, header.length);

      // Convert back to base64 for data URL
      let binary = '';
      const chunk = 8192;
      for (let i = 0; i < wavBytes.length; i += chunk) {
        binary += String.fromCharCode.apply(null, Array.from(wavBytes.subarray(i, i + chunk)));
      }
      const base64Wav = btoa(binary);
      
      return `data:audio/wav;base64,${base64Wav}`;
    }
    
    return null;
  } catch (error) {
    console.error("Podcast generation failed:", error);
    return null;
  }
}

export async function searchSyllabus(query: string, syllabus: any) {
  // Simple local search for now
  const results: any[] = [];
  const q = query.toLowerCase();
  
  Object.entries(syllabus).forEach(([cls, streams]: [any, any]) => {
    Object.entries(streams).forEach(([stream, subjects]: [any, any]) => {
      subjects.forEach((subj: any) => {
        if (subj.name.toLowerCase().includes(q)) {
          results.push({ type: 'subject', name: subj.name, class: cls, stream, id: subj.id });
        }
        subj.chapters.forEach((chap: any) => {
          if (chap.title.toLowerCase().includes(q) || chap.description.toLowerCase().includes(q)) {
            results.push({ type: 'chapter', name: chap.title, subject: subj.name, class: cls, stream, id: chap.id, subjectId: subj.id });
          }
        });
      });
    });
  });
  
  return results.slice(0, 10);
}
