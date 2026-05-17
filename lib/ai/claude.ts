import { AIProvider } from '../types';

export class ClaudeProvider implements AIProvider {
  name = 'Anthropic Claude';
  private apiKey = process.env.CLAUDE_API_KEY;
  private baseURL = 'https://api.anthropic.com/v1';

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseURL}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-3-opus-20240229',
          max_tokens: 2000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.content[0].text;
    } catch (error) {
      console.error('Claude API Error:', error);
      throw error;
    }
  }

  async *generateStreamingResponse(prompt: string): AsyncGenerator<string> {
    const response = await this.generateResponse(prompt);
    yield response;
  }
}
