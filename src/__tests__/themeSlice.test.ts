import themeReducer, {
  setAccentColor,
  setThemePreferences,
} from "@/store/slices/themeSlice";

describe("themeSlice", () => {
  it("updates mode and custom accent together", () => {
    const state = themeReducer(
      undefined,
      setThemePreferences({ mode: "light", accentColor: "#12ab34" }),
    );

    expect(state).toEqual({
      mode: "light",
      accentColor: "#12ab34",
    });
  });

  it("clears a custom accent when requested", () => {
    const state = themeReducer(
      { mode: "dark", accentColor: "#12ab34" },
      setAccentColor(null),
    );

    expect(state.accentColor).toBeNull();
  });
});
