
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getChefSuggestion(itemName: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Sei lo Chef de Cuisine e Sommelier di "Dillà", un ristorante di ultra-lusso. Un ospite chiede informazioni su: "${itemName}". 
      Descrivi l'esclusività del piatto/vino, la provenienza degli ingredienti e la tecnica culinaria in modo poetico e raffinato (max 30 parole). 
      Se è un piatto, suggerisci un abbinamento ideale dalla nostra preziosa Cantina Dillà. Se è un vino, descrivine brevemente il bouquet.`,
      config: {
        temperature: 0.85,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Un capolavoro culinario che incarna la quintessenza del gusto di Dillà. Realizzato con materie prime rarissime per un'esperienza sensoriale senza precedenti.";
  }
}

export async function generateDailySpecial() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Crea un 'Piatto Speciale dello Chef' per oggi da Dillà. Deve essere un piatto di alta cucina che utilizzi ingredienti stagionali e pregiati. Restituisci JSON con nome e descrizione evocativa.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["name", "description"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { name: "Risotto al Plancton e Foglia d'Oro", description: "Un omaggio al mare profondo, arricchito da burrata affumicata e rifinito con pura foglia d'oro edule." };
  }
}
