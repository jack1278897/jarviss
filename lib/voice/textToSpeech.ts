export class TextToSpeechService {
  private synth: SpeechSynthesis;

  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null as any;
  }

  speak(text: string, onStart?: () => void, onEnd?: () => void): void {
    if (!this.synth) return;

    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (onStart) {
      utterance.onstart = onStart;
    }

    if (onEnd) {
      utterance.onend = onEnd;
    }

    this.synth.speak(utterance);
  }

  stop(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  isSpeaking(): boolean {
    return this.synth?.speaking || false;
  }
}
