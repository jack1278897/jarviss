import { AIProvider } from '../types';

export class GroqProvider implements AIProvider {
  name = 'Groq';
  private apiKey = process.env.GROQ_API_KEY;
  private baseURL = 'https://api.groq.com/openai/v1';

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Groq API Error:', error);
      throw error;
    }
  }

  async *generateStreamingResponse(prompt: string): AsyncGenerator<string> {
    const response = await this.generateResponse(prompt);
    yield response;
  }
}
