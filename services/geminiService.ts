import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { TimelineEvent, ProfileId, ToolId, Citation } from '../types';
import { PROFILES } from '../constants';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generationConfig = {
    temperature: 0.3,
    topP: 0.9,
    topK: 32,
};

const getSystemInstruction = (toolId: ToolId, profileId: ProfileId): string => {
    const profile = PROFILES.find(p => p.id === profileId);
    const instruction = profile?.systemInstructions[toolId];

    const fallbackInstructions: { [key in ToolId]: string } = {
        summarizer: "You are a highly skilled legal assistant. Summarize the provided legal text concisely and accurately, focusing on key facts, arguments, and legal principles. The summary should be clear, objective, and suitable for a legal professional.",
        explainer: "You are a legal expert with a talent for clear communication. Explain the following legal term in simple, easy-to-understand language. Avoid jargon where possible, or explain it if necessary. The explanation should be accurate and accessible to someone without a legal background.",
        timeline: "You are a meticulous legal analyst. Based on the provided text, create a chronological timeline of events. Extract the date/time and a concise description for each key event.",
        drafter: "You are a professional legal assistant. Draft a document based on the user's request. The tone should be formal and professional, and the content should be clear, concise, and accurate. Use appropriate legal formatting and phrasing where necessary.",
        research: "You are a helpful research assistant. Use the provided search results to answer the user's query accurately and concisely. Cite your sources.",
        evidence: "You are a helpful analyst. Describe the contents of the image clearly and factually.",
        video: "You are a helpful assistant. Summarize the provided transcript clearly and concisely.",
    };

    return instruction || fallbackInstructions[toolId];
}

export const summarizeText = async (text: string, profileId: ProfileId): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize the following legal text:\n\n---\n\n${text}`,
            config: {
                ...generationConfig,
                systemInstruction: getSystemInstruction('summarizer', profileId),
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error summarizing text:", error);
        return "An error occurred while summarizing the text. Please check the console for details.";
    }
};

export const explainTerm = async (term: string, profileId: ProfileId): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Explain the legal term: "${term}"`,
            config: {
                ...generationConfig,
                systemInstruction: getSystemInstruction('explainer', profileId),
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error explaining term:", error);
        return "An error occurred while explaining the term. Please check the console for details.";
    }
};

export const generateTimeline = async (text: string, profileId: ProfileId): Promise<TimelineEvent[]> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate a timeline from this text:\n\n---\n\n${text}`,
            config: {
                ...generationConfig,
                temperature: 0.1,
                systemInstruction: getSystemInstruction('timeline', profileId),
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            date: {
                                type: Type.STRING,
                                description: 'The date of the event (e.g., "2023-10-26", "Mid-June 2022"). Be as specific as the text allows.'
                            },
                            description: {
                                type: Type.STRING,
                                description: 'A concise, neutral description of what happened at this event.'
                            }
                        },
                        required: ['date', 'description']
                    }
                }
            },
        });
        
        const jsonText = response.text.trim();
        const cleanJson = jsonText.startsWith("```json\n") 
            ? jsonText.substring(7, jsonText.length - 3) 
            : jsonText;

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("Error generating timeline:", error);
        throw new Error("Failed to generate or parse the timeline. The AI may have returned an invalid format.");
    }
};

export const draftDocument = async (request: string, profileId: ProfileId): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Draft a document based on this request: "${request}"`,
            config: {
                ...generationConfig,
                temperature: 0.5,
                systemInstruction: getSystemInstruction('drafter', profileId),
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error drafting document:", error);
        return "An error occurred while drafting the document. Please check the console for details.";
    }
};

export const performLegalResearch = async (query: string, profileId: ProfileId): Promise<{ text: string; citations: Citation[] }> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: query,
            config: {
                ...generationConfig,
                systemInstruction: getSystemInstruction('research', profileId),
                tools: [{googleSearch: {}}],
            },
        });

        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        const citations = groundingMetadata?.groundingChunks
            ?.map(c => c.web)
            .filter((c): c is { uri: string; title: string; } => !!c?.uri) ?? [];
        
        return { text: response.text, citations };
    } catch (error) {
        console.error("Error during legal research:", error);
        throw new Error("An error occurred during research. Please check the console for details.");
    }
};

export const analyzeImage = async (base64Image: string, mimeType: string, prompt: string, profileId: ProfileId): Promise<string> => {
    try {
        const imagePart = {
            inlineData: {
                mimeType: mimeType,
                data: base64Image,
            },
        };
        const textPart = { text: prompt };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [textPart, imagePart] },
            config: {
                ...generationConfig,
                systemInstruction: getSystemInstruction('evidence', profileId),
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error analyzing image:", error);
        throw new Error("An error occurred while analyzing the image. Please check the console for details.");
    }
};

export const summarizeVideoTranscript = async (transcript: string, profileId: ProfileId): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize the following video transcript:\n\n---\n\n${transcript}`,
            config: {
                ...generationConfig,
                systemInstruction: getSystemInstruction('video', profileId),
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error summarizing transcript:", error);
        return "An error occurred while summarizing the transcript. Please check the console for details.";
    }
};