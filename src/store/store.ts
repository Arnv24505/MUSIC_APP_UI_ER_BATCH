import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "./slices/playerSlice";
import libraryReducer from "./slices/librarySlice";
import themeReducer from "./slices/themeSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      player: playerReducer,
      library: libraryReducer,
      theme: themeReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];