// Plays the audio extracted from https://www.youtube.com/watch?v=sPEcx5UBh6M
// ("Yeh Prem Mol Liya" — Title Track) in a continuous background loop with smooth volume fade-in.

class RoyalWeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private fadeTimer: number | null = null;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = document.createElement('audio');
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.85;

      const srcWebm = document.createElement('source');
      srcWebm.src = '/audio/yeh-prem-mol-liya.webm';
      srcWebm.type = 'audio/webm';

      const srcM4a = document.createElement('source');
      srcM4a.src = '/audio/yeh-prem-mol-liya.m4a';
      srcM4a.type = 'audio/mp4';

      el.appendChild(srcWebm);
      el.appendChild(srcM4a);
      el.load();

      this.audio = el;
    }
    return this.audio;
  }

  public preload(): void {
    try {
      this.ensureAudio();
    } catch {
      // Ignore preload errors in restricted environments
    }
  }

  public start(): boolean {
    try {
      const audioEl = this.ensureAudio();
      if (this.isPlaying && !audioEl.paused) {
        return true;
      }

      if (this.fadeTimer !== null) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }

      audioEl.volume = 0.15;
      const playPromise = audioEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          this.isPlaying = false;
        });
      }

      this.isPlaying = true;

      // Smooth fade-in to 0.85 volume
      let currentVol = 0.15;
      this.fadeTimer = window.setInterval(() => {
        if (!this.audio || !this.isPlaying) {
          if (this.fadeTimer !== null) {
            clearInterval(this.fadeTimer);
            this.fadeTimer = null;
          }
          return;
        }
        currentVol = Math.min(0.85, currentVol + 0.07);
        this.audio.volume = currentVol;
        if (currentVol >= 0.85 && this.fadeTimer !== null) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      }, 120);

      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.fadeTimer !== null) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audio) {
      try {
        this.audio.pause();
      } catch {
        // Ignore
      }
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      return this.start();
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const royalAudio = new RoyalWeddingAudioEngine();
