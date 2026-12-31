"use client";

import { useEffect } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setPlaying, setVolume, toggleMute, togglePlay } from "@/store/slices/playerSlice";
import { audioService } from "@/services/audioService";

export function PlayerBar() {
  const dispatch = useAppDispatch();
  const { currentSong, isPlaying, volume, isMuted } = useAppSelector(
    (state) => state.player
  );

  useEffect(() => {
    audioService.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  useEffect(() => {
    if (!currentSong) return;

    if (isPlaying) {
        audioService.play(currentSong.streamUrl).catch((err) => {
        console.error("Audio play error:", err);
        dispatch(setPlaying(false));
      });
    } else {
      audioService.pause();
    }
  }, [currentSong, isPlaying, dispatch]);

  return (
    <footer className="h-20 shrink-0 border-t border-white/10 bg-[var(--surface)] px-6 flex items-center justify-between gap-4">
      <div className="min-w-0 flex-1">
        {currentSong ? (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSong.coverUrl}
              alt={currentSong.title}
              className="h-12 w-12 rounded-md object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {currentSong.title}
              </p>
              <p className="truncate text-xs text-[var(--muted)]">
                {currentSong.artist}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">
            Select a song to start listening
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => dispatch(togglePlay())}
          disabled={!currentSong}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-white disabled:opacity-40"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </button>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => dispatch(toggleMute())}
          aria-label={isMuted ? "Unmute" : "Mute"}
          className="p-1.5 text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={isMuted ? 0 : volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
          aria-label="Volume"
          className="w-24 accent-[var(--accent)]"
        />
      </div>
    </footer>
  );
}