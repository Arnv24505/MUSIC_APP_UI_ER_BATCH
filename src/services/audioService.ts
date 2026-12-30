
let audioInstance: HTMLAudioElement | null = null;

function getAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") {
    return null;
  }

  if (!audioInstance) {
    audioInstance = new Audio();
  }

  return audioInstance;
}

export const audioService = {
  play(streamUrl: string) {
    const audio = getAudio();
    if (!audio) return Promise.resolve();

    if (audio.src !== streamUrl) {
      audio.pause();
      audio.src = streamUrl;
      audio.load();
    }

    return audio.play();
  },

  pause() {
    const audio = getAudio();
    if (!audio) return;

    audio.pause();
  },

  setVolume(volume: number) {
    const audio = getAudio();
    if (!audio) return;

    audio.volume = volume;
  },
};