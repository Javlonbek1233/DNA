import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GeneratedSpecies {
  name: string;
  description: string;
  dnaSequence: string;
  majorTraits: string[];
  stats: {
    adaptability: number;
    intelligence: number;
    survival: number;
    energy: number;
  };
  explanation: string;
}

export async function generateNewSpecies(prompt: string): Promise<GeneratedSpecies> {
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `As an advanced A.I. Geneticist in DNA Forge, generate a new futuristic species based on the following input: ${prompt}. 
    Focus on evolution and futuristic biological capabilities.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          dnaSequence: { type: Type.STRING, description: "A complex biological-looking string representating genetic code" },
          majorTraits: { type: Type.ARRAY, items: { type: Type.STRING } },
          stats: {
            type: Type.OBJECT,
            properties: {
              adaptability: { type: Type.NUMBER },
              intelligence: { type: Type.NUMBER },
              survival: { type: Type.NUMBER },
              energy: { type: Type.NUMBER }
            },
            required: ["adaptability", "intelligence", "survival", "energy"]
          },
          explanation: { type: Type.STRING, description: "Scientific scientific explanation of the species evolution" }
        },
        required: ["name", "description", "dnaSequence", "majorTraits", "stats", "explanation"]
      }
    }
  });

  return JSON.parse(result.text);
}

export async function predictMutationEffect(currentDna: string, mutationType: string): Promise<string> {
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the genetic impact of applying a ${mutationType} mutation to the following DNA sequence: ${currentDna}. 
    Predict structural changes and biological outcomes in a scientific, futuristic tone.`
  });
  return result.text;
}
