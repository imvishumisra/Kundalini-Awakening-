import { GoogleGenAI } from "@google/genai";

function getAI() {
  // Use the user-selected API key if available, otherwise fallback to the environment key
  // In this environment, process.env.API_KEY is often made available globally or via define
  const apiKey = (window as any).process?.env?.API_KEY || (process.env as any).API_KEY || process.env.GEMINI_API_KEY || "";
  return new GoogleGenAI({ apiKey });
}

export async function getChakraInsights(chakraName: string) {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide deep spiritual and scientific insights about the ${chakraName} chakra in the context of Kundalini Yoga. Include its psychological impact and how to balance it. Format the response in a clean, readable way with sections. Use Hindi for the main content and English for technical terms.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching chakra insights:", error);
    throw error;
  }
}

export async function generateMeditationVideo(prompt: string, aspectRatio: '16:9' | '9:16' = '16:9') {
  const ai = getAI();
  try {
    const operation = await ai.models.generateVideos({
      model: 'veo-3.1-lite-generate-preview',
      prompt: `A highly detailed, cinematic, meditative visual of ${prompt}. Ethereal lighting, sacred geometry, slow motion, 4k, spiritual atmosphere.`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    });

    return operation;
  } catch (error) {
    console.error("Error generating video:", error);
    throw error;
  }
}

export async function pollVideoStatus(operationId: string) {
  const ai = getAI();
  try {
    // Using the correct method from the skill: ai.operations.getVideosOperation
    // Wait, the skill says: operation = await ai.operations.getVideosOperation({operation: operation});
    // But if we only have the operationId, we might need a different way.
    // Let's check the skill again for polling with ID.
    // Line 801: operation = await ai.operations.getVideosOperation({operation: operation});
    // It seems it takes the operation object.
    // If we only have the name (ID), we can pass an object with that name.
    const operation = await (ai as any).operations.getVideosOperation({
      operation: { name: operationId }
    });
    return operation;
  } catch (error) {
    console.error("Error polling video status:", error);
    throw error;
  }
}
