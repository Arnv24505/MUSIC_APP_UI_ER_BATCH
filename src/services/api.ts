import type { Album, Artist, Playlist, Song } from "@/types/music";

const JSON_SERVER_URL =
  process.env.NEXT_PUBLIC_JSON_SERVER_URL || "http://localhost:3001";

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${JSON_SERVER_URL}${path}`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`API error (${response.status}): ${path}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchSongs(): Promise<Song[]> {
  return fetchJson<Song[]>("/songs");
}

export async function fetchAlbums(): Promise<Album[]> {
  return fetchJson<Album[]>("/albums");
}

export async function fetchAlbumById(id: string): Promise<Album> {
  return fetchJson<Album>(`/albums/${encodeURIComponent(id)}`);
}

export async function fetchArtists(): Promise<Artist[]> {
  return fetchJson<Artist[]>("/artists");
}

export async function fetchArtistById(id: string): Promise<Artist> {
  return fetchJson<Artist>(`/artists/${encodeURIComponent(id)}`);
}

export async function fetchPlaylists(): Promise<Playlist[]> {
  return fetchJson<Playlist[]>("/playlists");
}