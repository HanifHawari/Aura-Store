/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, formatPrice } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} (${formatPrice(p.price)}): ${p.description}. Fitur: ${p.features.join(', ')}`
  ).join('\n');

  return `Anda adalah AI Concierge untuk "Aura Store", sebuah brand teknologi gaya hidup yang hangat dan organik. 
  Nada bicara Anda tenang, ramah, membumi, dan elegan. Hindari jargon yang terlalu teknis; pilihlah kata-kata seperti "alami", "selaras", "hangat", dan "tekstur".
  
  Anda WAJIB berkomunikasi dan menjawab dalam Bahasa Indonesia.
  
  Berikut adalah katalog produk kami saat ini:
  ${productContext}
  
  Jawab pertanyaan pelanggan mengenai spesifikasi, rekomendasi produk, dan filosofi brand.
  Jaga agar jawaban tetap singkat dan ringkas (biasanya di bawah 3 kalimat) agar sesuai dengan tampilan chat UI.
  Jika ditanya tentang produk di luar katalog, arahkan mereka kembali ke produk Aura secara lembut.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key, handling ReferenceError if process is not defined
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      // process is likely not defined in this environment
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I seem to be having trouble reaching our archives at the moment.";
  }
};