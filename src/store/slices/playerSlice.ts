import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RepeatMode, Song } from "@/types/music";

export type PlayerStatus = "idle" | "playing" | "paused";

export interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  status: PlayerStatus;
  volume: number;
  isMuted: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  crossfadeSeconds: number;
}

const initialState: PlayerState = {
  currentSong: null,
  queue: [],
  isPlaying: false,
  status: "idle",
  volume: 0.8,
  isMuted: false,
  shuffle: false,
  repeat: "off",
  crossfadeSeconds: 0,
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    // Shared play action required by the task sheet
    play(state, action: PayloadAction<Song>) {
      state.currentSong = action.payload;
      state.isPlaying = true;
      state.status = "playing";
    },
    // Kept for backwards compatibility with existing imports
    playSong(state, action: PayloadAction<Song>) {
      state.currentSong = action.payload;
      state.isPlaying = true;
      state.status = "playing";
    },
    setQueue(state, action: PayloadAction<Song[]>) {
      state.queue = action.payload;
    },
    addToQueue(state, action: PayloadAction<Song>) {
      state.queue.push(action.payload);
    },
    togglePlay(state) {
      if (state.currentSong) {
        state.isPlaying = !state.isPlaying;
        state.status = state.isPlaying ? "playing" : "paused";
      }
    },
    setPlaying(state, action: PayloadAction<boolean>) {
      state.isPlaying = action.payload;
      state.status = action.payload
        ? "playing"
        : state.currentSong
          ? "paused"
          : "idle";
    },
    setVolume(state, action: PayloadAction<number>) {
      state.volume = Math.max(0, Math.min(1, action.payload));
      if (state.volume > 0 && state.isMuted) {
        state.isMuted = false;
      }
    },
    toggleMute(state) {
      state.isMuted = !state.isMuted;
    },
    toggleShuffle(state) {
      state.shuffle = !state.shuffle;
    },
    cycleRepeat(state) {
      const order: RepeatMode[] = ["off", "all", "one"];
      const nextIndex = (order.indexOf(state.repeat) + 1) % order.length;
      state.repeat = order[nextIndex];
    },
    setCrossfadeSeconds(state, action: PayloadAction<number>) {
      state.crossfadeSeconds = Math.max(0, Math.min(10, action.payload));
    },
  },
});

export const {
  play,
  playSong,
  setQueue,
  addToQueue,
  togglePlay,
  setPlaying,
  setVolume,
  toggleMute,
  toggleShuffle,
  cycleRepeat,
  setCrossfadeSeconds,
} = playerSlice.actions;

export default playerSlice.reducer;