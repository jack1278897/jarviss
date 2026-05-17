import { AIProvider, ProviderType } from '../types';
import { GroqProvider } from './groq';
import { OpenAIProvider } from './openai';
import { GeminiProvider } from './gemini';
import { ClaudeProvider } from './claude';

class AIFactory {
  private providers: Map<ProviderType, AIProvider> = new Map();

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders(): void {
    this.providers.set('groq', new GroqProvider());
    this.providers.set('openai', new OpenAIProvider());
    this.providers.set('gemini', new GeminiProvider());
    this.providers.set('claude', new ClaudeProvider());
  }

  getProvider(type: ProviderType): AIProvider {
    const provider = this.providers.get(type);
    if (!provider) {
      throw new Error(`Provider ${type} not found.`);
    }
    return provider;
  }

  async generateResponse(
    prompt: string,
    provider: ProviderType = 'groq'
  ): Promise<string> {
    const aiProvider = this.getProvider(provider);
    return aiProvider.generateResponse(prompt);
  }

  async *generateStreamingResponse(
    prompt: string,
    provider: ProviderType = 'groq'
  ): AsyncGenerator<string> {
    const aiProvider = this.getProvider(provider);
    yield* aiProvider.generateStreamingResponse(prompt);
  }
}

export const aiFactory = new AIFactory();
