export type SongTag = "Focus" | "Workout" | "Relax";

export type RepeatMode = "off" | "all" | "one";

export type ThemeMode = "light" | "dark" | "custom";

export interface Song {
  id: string;
  title: string;
  artistId: string;
  artist: string;
  albumId: string;
  album: string;
  genre: string;
  tags: SongTag[];
  year: number;
  duration: number; // in seconds
  coverUrl: string;
  streamUrl: string;
  playCount: number;
  lastPlayed: string | null;
  youtubeVideoId?: string;
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  artist: string;
  year: number;
  coverUrl: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  followers: number;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  songIds: string[];
}

export interface LyricsLine {
  time: number; // seconds
  text: string;
}