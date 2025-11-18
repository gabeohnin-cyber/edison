
import { GoogleGenAI } from "@google/genai";
import { GeneratedReport, MarketInsight, TrendMetric, GroundingChunk } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBusinessReport = async (userTopic?: string): Promise<GeneratedReport> => {
  const date = new Date().toLocaleDateString();
  
  const topicPrompt = userTopic 
    ? `Focus specifically on emerging market gaps and trends related to: ${userTopic}.` 
    : "Analyze under-served global market niches, emerging consumer behaviors, and unaddressed pain points.";

  // We ask for JSON wrapped in code blocks because we cannot use responseSchema with googleSearch tool.
  const prompt = `
    You are an elite market intelligence analyst.
    First, use Google Search to find the absolute latest business trends, Reddit discussions, and consumer complaints for today, ${date}.
    ${topicPrompt}
    
    Based on this real-time grounded data, identify 4 distinct "Market Opportunities".
    
    Return your response as a VALID JSON object wrapped in \`\`\`json\`\`\` code blocks. 
    The JSON must match this structure exactly:
    {
      "globalTrends": [
        { "topic": "String (trend name)", "score": Number (0-100 relevance) }
      ],
      "insights": [
        {
          "title": "String (Catchy Venture Name)",
          "description": "String (2 sentence description of the business concept)",
          "imagePrompt": "String (A highly detailed visual prompt to generate a futuristic, photorealistic concept image of this product/service in action)",
          "painPoints": { "value": Number (1-10), "label": "String (e.g. Severe, Critical, High)" },
          "solutionGaps": { "value": Number (1-10), "label": "String (e.g. High, Moderate)" },
          "communities": { "count": Number (estimated count), "platformCount": Number (platforms like Reddit, Discord, FB) },
          "revenuePotential": { "value": Number (1-10), "label": "String (e.g. Excellent, Very High)" }
        }
      ]
    }
    
    Generate 4 insights. Ensure the "label" fields (Severe, High, Excellent) match the intensity of the value.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];

    const parsedData = parseJSONResponse(text);
    
    // Generate images for each insight in parallel
    const insightsWithImages = await Promise.all(parsedData.insights.map(async (insight) => {
      try {
        const imageUrl = await generateInsightImage(insight.imagePrompt);
        return { ...insight, imageUrl };
      } catch (e) {
        console.error("Image generation failed for", insight.title, e);
        return insight;
      }
    }));

    return {
      globalTrends: parsedData.globalTrends,
      insights: insightsWithImages,
      rawGroundingChunks: groundingChunks
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

const parseJSONResponse = (text: string): { insights: MarketInsight[], globalTrends: TrendMetric[] } => {
  try {
    // Extract JSON from code blocks
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1]);
    }
    // Fallback: try parsing the whole text if it's just JSON
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse JSON response", e);
    // Return dummy data in worst case to prevent crash
    return {
      globalTrends: [],
      insights: []
    };
  }
};

export const generateInsightImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt + ", futuristic concept art, isometric 3d, volumetric lighting, highly detailed, technological, glossy finish, cinematic composition, 8k resolution, trending on artstation, octane render, vibrant neon accents",
      config: {
        numberOfImages: 1,
        aspectRatio: '16:9',
        outputMimeType: 'image/jpeg'
      },
    });
    
    const base64 = response.generatedImages?.[0]?.image?.imageBytes;
    if (base64) {
      return `data:image/jpeg;base64,${base64}`;
    }
    return "";
  } catch (error) {
    console.error("Imagen Error:", error);
    return "";
  }
};
