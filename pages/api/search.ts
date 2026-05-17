import type { NextApiRequest, NextApiResponse } from 'next';
import { SearchService } from '../../lib/search/searchService';
import { SearchResult } from '../../lib/types';

type ResponseData = {
  results?: SearchResult[];
  error?: string;
};

const searchService = new SearchService();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { query, type = 'web' } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    let results;

    if (type === 'news') {
      results = await searchService.getNews(query);
    } else {
      results = await searchService.search(query);
    }

    return res.status(200).json({ results });
  } catch (error) {
    console.error('Search API Error:', error);
    return res.status(500).json({ error: 'Failed to search' });
  }
}
