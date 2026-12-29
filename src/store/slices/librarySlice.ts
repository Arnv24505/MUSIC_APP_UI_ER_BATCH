import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Playlist } from "@/types/music";

export interface LibraryState {
  likedSongIds: string[];
  likedAlbumIds: string[];
  playlists: Playlist[];
}

const initialState: LibraryState = {
  likedSongIds: [],
  likedAlbumIds: [],
  playlists: [],
};

const librarySlice = createSlice({
  name: "library",
  initialState,
  reducers: {
    setLikedSongs(state, action: PayloadAction<string[]>) {
      state.likedSongIds = action.payload;
    },
    toggleLikeSong(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.likedSongIds.includes(id)) {
        state.likedSongIds = state.likedSongIds.filter((item) => item !== id);
      } else {
        state.likedSongIds.push(id);
      }
    },
    toggleLikeAlbum(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.likedAlbumIds.includes(id)) {
        state.likedAlbumIds = state.likedAlbumIds.filter((item) => item !== id);
      } else {
        state.likedAlbumIds.push(id);
      }
    },
    setPlaylists(state, action: PayloadAction<Playlist[]>) {
      state.playlists = action.payload;
    },
    addPlaylist(state, action: PayloadAction<Playlist>) {
      state.playlists.push(action.payload);
    },
  },
});

export const {
  setLikedSongs,
  toggleLikeSong,
  toggleLikeAlbum,
  setPlaylists,
  addPlaylist,
} = librarySlice.actions;

export default librarySlice.reducer;