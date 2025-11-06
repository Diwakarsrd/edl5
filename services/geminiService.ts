import { GoogleGenAI, Type } from "@google/genai";
import { ImageData, SimilarityResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (imageData: ImageData) => {
  return {
    inlineData: {
      data: imageData.base64,
      mimeType: imageData.mimeType,
    },
  };
};

export const compareFaces = async (imageOne: ImageData, imageTwo: ImageData): Promise<SimilarityResult> => {
  const model = 'gemini-2.5-flash';

  const prompt = "Analyze these two images and determine the similarity of the faces shown. Provide a similarity score from 0 to 100 (where 100 is a perfect match), a brief one-sentence analysis, an estimated cosine similarity (between -1 and 1), and an estimated euclidean distance (non-negative). Respond ONLY with a valid JSON object with the keys 'score' (number), 'feedback' (string), 'cosineSimilarity' (number), and 'euclideanDistance' (number).";
  
  const imagePart1 = fileToGenerativePart(imageOne);
  const imagePart2 = fileToGenerativePart(imageTwo);

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart1, imagePart2, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Similarity score from 0 to 100." },
            feedback: { type: Type.STRING, description: "A brief analysis of the comparison." },
            cosineSimilarity: { type: Type.NUMBER, description: "Estimated cosine similarity between -1 and 1." },
            euclideanDistance: { type: Type.NUMBER, description: "Estimated euclidean distance, non-negative." }
          },
          required: ["score", "feedback", "cosineSimilarity", "euclideanDistance"],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as SimilarityResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get similarity analysis from the AI. Please try again.");
  }
};
