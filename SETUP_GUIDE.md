# JARVIS AI Assistant - Installation & Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- API Keys from:
  - [Groq](https://console.groq.com)
  - [OpenAI](https://platform.openai.com)
  - [Google Gemini](https://ai.google.dev)
  - [Anthropic Claude](https://console.anthropic.com)
  - [SearchAPI](https://www.searchapi.io)

### Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/jack1278897/jarviss.git
cd jarviss

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Add your API keys to .env.local
# Edit .env.local and add:
# GROQ_API_KEY=your_key_here
# OPENAI_API_KEY=your_key_here
# GEMINI_API_KEY=your_key_here
# CLAUDE_API_KEY=your_key_here
# SEARCHAPI_KEY=your_key_here

# 5. Run development server
npm run dev

# 6. Open browser
# http://localhost:3000
```

## 🐳 Docker Setup

```bash
# 1. Create .env.local with your API keys

# 2. Build and run with Docker Compose
docker-compose up

# Access at http://localhost:3000
```

## 📦 Build for Production

```bash
# Build
npm run build

# Start production server
npm start
```

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

## 🎤 Features

### Voice Activation
Say "Hey Jarvis" to wake up the assistant:
1. The AI Orb will glow
2. Speak your question
3. JARVIS responds with voice + text

### Chat Mode
- Type messages directly
- Get AI responses from your chosen provider
- Switch providers anytime

### Real-time Search
Ask questions like:
- "What's the latest news?"
- "Search for..."
- "Find information about..."
- JARVIS will search the web and provide answers

## 🔧 Configuration

### Switch AI Provider
Edit in the app or use environment variable:
```
NEXT_PUBLIC_AI_PROVIDER=groq  # groq, openai, gemini, claude
```

### API Keys
Get free credits from:
- **Groq**: Free tier - 30 requests/minute
- **OpenAI**: Free trial credit
- **Gemini**: Free tier available
- **Claude**: Free trial tier
- **SearchAPI**: Free tier available

## 🛠️ Development

### Project Structure
```
jarviss/
├── components/         # React components
├── lib/               # Logic & services
│   ├── ai/           # AI providers
│   ├── voice/        # Voice services
│   └── search/       # Search service
├── pages/            # Next.js pages
├── styles/           # CSS files
└── README.md
```

### Adding New Providers

1. Create new provider file in `lib/ai/providers/`
2. Implement `AIProvider` interface
3. Add to factory in `lib/ai/factory.ts`
4. Export provider class

Example:
```typescript
// lib/ai/providers/newprovider.ts
import { AIProvider } from '../types';

export class NewProvider implements AIProvider {
  name = 'New Provider';

  async generateResponse(prompt: string): Promise<string> {
    // Implementation here
  }

  async *generateStreamingResponse(prompt: string): AsyncGenerator<string> {
    // Streaming implementation
  }
}
```

## 📚 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Tailwind CSS](https://tailwindcss.com)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

## 🐛 Troubleshooting

### No voice response
- Check browser permissions
- Ensure `SEARCHAPI_KEY` is set
- Check browser console for errors

### API errors
- Verify API keys are correct
- Check if API quota is exceeded
- Ensure API is enabled in provider dashboard

### Styling issues
- Clear `.next` folder and rebuild
- Check if Tailwind CSS is properly configured

## 📝 License

MIT

## 👨‍💻 Author

jack1278897

---

**Ready to chat with JARVIS!** 🚀
