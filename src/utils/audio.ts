// Web Speech API + subtle Web Audio API fallback for reliable Japanese pronunciation & audio test

let currentUtterance: SpeechSynthesisUtterance | null = null;
let fallbackTimer: number | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (fallbackTimer !== null) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors in restricted environments
    }
  }
  currentUtterance = null;
}

export function playSoftChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [523.25, 659.25]; // C5 -> E5 gentle chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.38);
    });
  } catch {
    // Ignore audio context errors if blocked by browser policy
  }
}

export function speakJapanese(
  text: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
    durationMsFallback?: number;
  }
): void {
  stopSpeaking();

  const estimatedMs = options?.durationMsFallback ?? Math.max(1800, Math.min(6000, text.length * 140));

  if (!isSpeechSupported()) {
    playSoftChime();
    fallbackTimer = window.setTimeout(() => {
      options?.onEnd?.();
    }, estimatedMs);
    return;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const jpVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ja'));
    if (jpVoice) {
      utterance.voice = jpVoice;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      currentUtterance = null;
      options?.onEnd?.();
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    // Safety timer in case speechSynthesis hangs in headless browsers
    fallbackTimer = window.setTimeout(finish, estimatedMs + 1500);

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch {
    playSoftChime();
    fallbackTimer = window.setTimeout(() => {
      options?.onEnd?.();
    }, estimatedMs);
  }
}
