export interface PromptExample {
  input: string;
  output: string;
}

export interface StructuredPrompt {
  role: string;
  context: string;
  skills: string[]; // Functional capabilities
  constraints: string[]; // Rules and boundaries
  workflow: string[]; // Step-by-step logic
  outputFormat: string;
  examples: PromptExample[];
  initialization: string; // How the bot should start the conversation
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  data: StructuredPrompt | null;
}
