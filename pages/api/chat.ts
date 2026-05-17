import type { NextApiRequest, NextApiResponse } from 'next';
import { aiFactory } from '../../lib/ai/factory';
import { ProviderType } from '../../lib/types';

type ResponseData = {
  response?: string;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, provider = 'groq' } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const response = await aiFactory.generateResponse(
      prompt,
      provider as ProviderType
    );
    return res.status(200).json({ response });
  } catch (error) {
    console.error('Chat API Error:', error);
    return res
      .status(500)
      .json({ error: 'Failed to generate response' });
  }
}
