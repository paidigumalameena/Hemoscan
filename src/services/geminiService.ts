import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeImage(base64Image: string): Promise<Omit<AnalysisResult, 'imageUrl'>> {
  try {
    // Extract base64 data and mime type from data URL
    const match = base64Image.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
    if (!match) {
      throw new Error("Invalid image format");
    }
    
    const mimeType = match[1];
    const data = match[2];

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType,
            data
          }
        },
        "Analyze this image of an eye conjunctiva or fingernail for signs of anemia. Estimate the hemoglobin level based on pallor (paleness) and color features."
      ],
      config: {
        systemInstruction: "You are HemoScan, an AI-powered healthcare system designed to detect hemoglobin levels and identify possible signs of Anemia using non-invasive image analysis. You analyze images of the eye conjunctiva or fingernail and predict whether a person has normal or low hemoglobin levels. Provide an estimated hemoglobin level, a status (Normal, Mild Anemia, or Severe Anemia), confidence percentage, detailed analysis of the visual features (RGB color, texture, pallor) that led to this conclusion, and a health recommendation.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hemoglobinLevel: {
              type: Type.STRING,
              description: "Estimated hemoglobin level (e.g., '12.5 g/dL', '< 8.0 g/dL')",
            },
            status: {
              type: Type.STRING,
              description: "Must be exactly one of: 'Normal', 'Mild Anemia', or 'Severe Anemia'",
            },
            confidence: {
              type: Type.STRING,
              description: "Percentage confidence in the prediction (e.g., '85%')",
            },
            analysis: {
              type: Type.STRING,
              description: "Detailed analysis of the visual features (RGB color, texture, pallor) that led to this conclusion.",
            },
            recommendation: {
              type: Type.STRING,
              description: "Health recommendation based on the result.",
            }
          },
          required: ["hemoglobinLevel", "status", "confidence", "analysis", "recommendation"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI model");
    }

    const result = JSON.parse(text);
    
    // Validate status
    if (!['Normal', 'Mild Anemia', 'Severe Anemia'].includes(result.status)) {
      result.status = 'Normal'; // Fallback
    }

    return result;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze the image. Please try again with a clearer picture.");
  }
}
