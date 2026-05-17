# 🎤 JARVIS - AI Assistant Web App

A futuristic, voice-enabled AI assistant inspired by Tony Stark's JARVIS from Iron Man. Built with Next.js, React, TypeScript, and Framer Motion.

## ✨ Features

- 🎤 **Voice Activation** - Say "Hey Jarvis" to wake up the assistant
- 🤖 **Multi-AI Support** - Switch between Groq, OpenAI, Gemini, and Claude
- 🔍 **Real-time Web Search** - Live internet search integration
- 🎨 **Futuristic UI** - Neon theme with glassmorphism and animations
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🔊 **Text-to-Speech** - AI responds with voice
- 📊 **State Management** - Zustand for efficient state handling
- 🚀 **Production Ready** - Docker support and optimized builds

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/jack1278897/jarviss.git
cd jarviss

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your API keys to .env.local
# GROQ_API_KEY=...
# OPENAI_API_KEY=...
# GEMINI_API_KEY=...
# CLAUDE_API_KEY=...
# SEARCHAPI_KEY=...

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📦 Get API Keys

| Provider | Link | Free Tier |
|----------|------|----------|
| Groq | [console.groq.com](https://console.groq.com) | 30 req/min |
| OpenAI | [platform.openai.com](https://platform.openai.com) | $5 credit |
| Gemini | [ai.google.dev](https://ai.google.dev) | Free |
| Claude | [console.anthropic.com](https://console.anthropic.com) | Free trial |
| SearchAPI | [searchapi.io](https://www.searchapi.io) | Free tier |

## 🐳 Docker Setup

```bash
# Build and run with Docker Compose
docker-compose up

# Access at http://localhost:3000
```

## 📦 Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🎤 How to Use

### Voice Mode
1. Say "Hey Jarvis"
2. The AI Orb will glow and light up
3. Speak your question
4. JARVIS responds with voice + text

### Chat Mode
1. Type your message
2. Click "Send" or press Enter
3. Get AI response with voice

### Web Search
Ask questions like:
- "What's the latest news?"
- "Search for AI trends"
- "Find information about..."

## 🔧 Configuration

### Switch AI Provider
Edit in the app or set environment variable:
```env
NEXT_PUBLIC_AI_PROVIDER=groq  # groq, openai, gemini, claude
```

## 📁 Project Structure

```
jarviss/
├── components/        # React components
├── lib/
│   ├── ai/           # AI providers (Groq, OpenAI, Gemini, Claude)
│   ├── voice/        # Voice recognition & synthesis
│   ├── search/       # Web search service
│   ├── store.ts      # Zustand state management
│   └── types.ts      # TypeScript interfaces
├── pages/            # Next.js pages and APIs
├── styles/           # Global styles and animations
└── public/           # Static files
```

## 🎨 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **State**: Zustand
- **AI**: Multi-provider support (Groq, OpenAI, Gemini, Claude)
- **Voice**: Web Speech API
- **Search**: SearchAPI integration
- **Deployment**: Docker, Vercel-ready

## 🚀 Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Add environment variables in Vercel dashboard.

### Self-Hosted

```bash
npm run build
npm start
```

## 🌟 Future Upgrades

- ✨ Streaming responses
- 🎙️ Advanced voice modulation with Bark AI
- 🖥️ Local LLM support (Ollama)
- 🌍 Multi-language support
- 💾 Conversation history persistence
- 🎭 Custom AI personalities
- 📧 Email/Calendar integration
- 📊 Advanced analytics

## 📝 License

MIT

## 👨‍💻 Author

jack1278897

---

**Start chatting with your futuristic AI assistant!** 🚀
