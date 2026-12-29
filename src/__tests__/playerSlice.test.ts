import playerReducer, {
  playSong,
  setVolume,
  togglePlay,
} from "@/store/slices/playerSlice";
import type { Song } from "@/types/music";

const sampleSong: Song = {
  id: "song-1",
  title: "Midnight Horizon",
  artistId: "artist-1",
  artist: "Aurora Echo",
  albumId: "album-1",
  album: "Neon Skies",
  genre: "Electronic",
  tags: ["Focus"],
  year: 2025,
  duration: 215,
  coverUrl: "https://picsum.photos/seed/song1/400/400",
  streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  playCount: 0,
  lastPlayed: null,
};

describe("playerSlice", () => {
  it("plays a song and toggles playback", () => {
    const state1 = playerReducer(undefined, playSong(sampleSong));
    expect(state1.currentSong?.id).toBe("song-1");
    expect(state1.isPlaying).toBe(true);

    const state2 = playerReducer(state1, togglePlay());
    expect(state2.isPlaying).toBe(false);
  });

  it("clamps volume between 0 and 1", () => {
    const loud = playerReducer(undefined, setVolume(2));
    expect(loud.volume).toBe(1);

    const quiet = playerReducer(undefined, setVolume(-0.5));
    expect(quiet.volume).toBe(0);
  });
});