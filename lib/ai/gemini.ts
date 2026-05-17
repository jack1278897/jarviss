import { AIProvider } from '../types';

export class GeminiProvider implements AIProvider {
  name = 'Google Gemini';
  private apiKey = process.env.GEMINI_API_KEY;
  private baseURL = 'https://generativelanguage.googleapis.com/v1beta/models';

  async generateResponse(prompt: string): Promise<string> {
    try {
      const response = await fetch(
        `${this.baseURL}/gemini-pro:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      );

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  async *generateStreamingResponse(prompt: string): AsyncGenerator<string> {
    const response = await this.generateResponse(prompt);
    yield response;
  }
}
