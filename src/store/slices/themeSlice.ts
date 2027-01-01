import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ThemeMode } from "@/types/music";

export interface ThemeState {
  mode: ThemeMode;
  accentColor: string | null;
}

const initialState: ThemeState = {
  mode: "dark",
  accentColor: null,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
    setAccentColor(state, action: PayloadAction<string | null>) {
      state.accentColor = action.payload;
    },
    setThemePreferences(
      state,
      action: PayloadAction<Pick<ThemeState, "mode" | "accentColor">>,
    ) {
      state.mode = action.payload.mode;
      state.accentColor = action.payload.accentColor;
    },
  },
});

export const { setThemeMode, setAccentColor, setThemePreferences } =
  themeSlice.actions;

export default themeSlice.reducer;