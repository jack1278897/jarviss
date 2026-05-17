export class SpeechRecognitionService {
  private recognition: any = null;
  private transcript = '';

  constructor() {
    this.initialize();
  }

  private initialize(): void {
    if (typeof window === 'undefined') return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';
    }
  }

  startListening(onTranscript: (text: string) => void, onEnd: () => void): void {
    if (!this.recognition) return;

    this.transcript = '';

    this.recognition.onresult = (event: any) => {
      let interim = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          this.transcript += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      onTranscript(this.transcript + interim);
    };

    this.recognition.onend = () => {
      onEnd();
    };

    this.recognition.onerror = (event: any) => {
      console.error('Recognition error:', event.error);
    };

    this.recognition.start();
  }

  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  getTranscript(): string {
    return this.transcript;
  }
}
