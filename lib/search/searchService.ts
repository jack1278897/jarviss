import { SearchResult } from '../types';

export class SearchService {
  private apiKey = process.env.SEARCHAPI_KEY;
  private baseURL = 'https://www.searchapi.io/api/v1/search';

  async search(query: string): Promise<SearchResult[]> {
    try {
      const params = new URLSearchParams({
        engine: 'google',
        q: query,
        api_key: this.apiKey || '',
      });

      const response = await fetch(`${this.baseURL}?${params}`);
      if (!response.ok) throw new Error('Search API Error');

      const data = await response.json();
      const results = data.organic_results || [];

      return results.slice(0, 5).map((result: any) => ({
        title: result.title,
        url: result.link,
        snippet: result.snippet,
        source: new URL(result.link).hostname,
      }));
    } catch (error) {
      console.error('Search Error:', error);
      return [];
    }
  }

  async getNews(query?: string): Promise<SearchResult[]> {
    try {
      const params = new URLSearchParams({
        engine: 'google_news',
        q: query || 'latest news',
        api_key: this.apiKey || '',
      });

      const response = await fetch(`${this.baseURL}?${params}`);
      if (!response.ok) throw new Error('News API Error');

      const data = await response.json();
      const results = data.news_results || [];

      return results.slice(0, 5).map((result: any) => ({
        title: result.title,
        url: result.link,
        snippet: result.snippet,
        source: result.source,
      }));
    } catch (error) {
      console.error('News Error:', error);
      return [];
    }
  }
}
