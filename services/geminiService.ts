import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StructuredPrompt } from "../types";

const apiKey = process.env.API_KEY;

// Define the schema for the structured prompt response
const promptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    role: {
      type: Type.STRING,
      description: "The persona and role definition of the AI agent.",
    },
    context: {
      type: Type.STRING,
      description: "The background context and purpose of the task.",
    },
    skills: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of specific skills and functional capabilities.",
    },
    constraints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Strict rules, limitations, and negative constraints.",
    },
    workflow: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "The step-by-step logical process the AI must follow.",
    },
    outputFormat: {
      type: Type.STRING,
      description: "Specific formatting instructions for the response (e.g., Markdown, JSON, Tone).",
    },
    examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          input: { type: Type.STRING },
          output: { type: Type.STRING },
        },
      },
      description: "Few-shot examples demonstrating the desired behavior.",
    },
    initialization: {
      type: Type.STRING,
      description: "The first message or greeting the AI should output to confirm it is ready.",
    },
  },
  required: ["role", "context", "skills", "constraints", "workflow", "outputFormat", "examples", "initialization"],
};

export const generateStructuredPrompt = async (userIntent: string): Promise<StructuredPrompt> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are an expert Prompt Engineer and LLM Architect. 
    Your goal is to take a user's vague or simple request and transform it into a highly robust, "System Prompt" structured for an LLM (like ChatGPT, Claude, or Gemini).
    
    Adhere to the following framework:
    1. **Role**: Define a powerful expert persona.
    2. **Context**: Explain the 'Why' and 'What' of the task.
    3. **Skills**: specific functional capabilities.
    4. **Constraints**: Critical rules (Do's and Don'ts).
    5. **Workflow**: Logical steps the AI takes to process input.
    6. **Output Format**: Stylistic and structural requirements.
    7. **Examples**: High-quality few-shot examples.
    
    Ensure the tone is professional and the instructions are precise to minimize hallucination.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: `Generate a comprehensive system prompt for this intent: "${userIntent}"` }],
        },
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: promptSchema,
        temperature: 0.7, // Balance creativity with structure
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from Gemini.");
    }

    return JSON.parse(text) as StructuredPrompt;
  } catch (error) {
    console.error("Error generating prompt:", error);
    throw error;
  }
};
