export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface AIProvider {
  name: string;
  generateResponse(prompt: string): Promise<string>;
  generateStreamingResponse(prompt: string): AsyncGenerator<string>;
}

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  source: string;
}

export interface VoiceConfig {
  language: string;
  rate: number;
  pitch: number;
  volume: number;
}

export type ProviderType = 'groq' | 'openai' | 'gemini' | 'claude';
