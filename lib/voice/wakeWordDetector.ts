export class WakeWordDetector {
  private recognition: any = null;
  private isListening = false;
  private wakeWords = ['hey jarvis', 'jarvis', 'hey jarvis assistant'];

  constructor() {
    this.initializeRecognition();
  }

  private initializeRecognition(): void {
    if (typeof window === 'undefined') return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';
    }
  }

  startListening(onWakeWordDetected: () => void): void {
    if (!this.recognition) return;

    this.isListening = true;

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase();

        if (event.results[i].isFinal) {
          if (this.wakeWords.some((word) => transcript.includes(word))) {
            onWakeWordDetected();
          }
        } else {
          interimTranscript += transcript;
        }
      }
    };

    this.recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
    };

    this.recognition.start();
  }

  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }
}
