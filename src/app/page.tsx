"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { playSong } from "@/store/slices/playerSlice";
import { fetchSongs } from "@/services/api";
import type { Song } from "@/types/music";

const teamAreas = [
  { name: "Vidhi", area: "Home, Albums, Likes, Tag Filter", href: "/library" },
  { name: "Yashika", area: "Themes, Artists, Search, Streaks", href: "/search" },
  { name: "Vanshika Dhawan", area: "Music Player, Queue, Crossfade, EQ", href: "/" },
  { name: "Vanshika Bhatia", area: "Playlists, Lyrics, Drag & Drop, Share Card", href: "/playlists" },
  { name: "Arnav Agarwal", area: "Video Mode, APIs, Stats, Visualizer, Sync", href: "/video" },
];

export default function HomePage() {
  const dispatch = useAppDispatch();
  const [songs, setSongs] = useState<Song[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSongs()
      .then(setSongs)
      .catch(() => {
        setError("JSON Server is not running. Start it with: npm run server");
      });
  }, []);

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Welcome to PulseStream</h1>
        <p className="text-sm text-[var(--muted)]">
          Starter Next.js + TypeScript + Redux + JSON Server setup for the team.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Team Feature Areas</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teamAreas.map((member) => (
            <Link
              key={member.name}
              href={member.href}
              className="rounded-xl border border-white/10 bg-[var(--surface)] p-4 hover:border-[var(--accent)] transition-colors"
            >
              <p className="font-semibold">{member.name}</p>
              <p className="mt-1 text-xs text-[var(--muted)]">{member.area}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Sample Tracks (from db.json)</h2>
        {error ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300">
            {error}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {songs.map((song) => (
              <div
                key={song.id}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[var(--surface)] p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={song.coverUrl}
                  alt={song.title}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{song.title}</p>
                  <p className="truncate text-xs text-[var(--muted)]">
                    {song.artist} · {song.album}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(playSong(song))}
                  aria-label={`Play ${song.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white"
                >
                  <Play className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}