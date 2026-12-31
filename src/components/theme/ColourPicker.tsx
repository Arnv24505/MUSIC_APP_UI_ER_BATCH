"use client";

interface ColourPickerProps {
  color: string;
  onChange: (color: string) => void;
}

export function ColourPicker({ color, onChange }: ColourPickerProps) {
  return (
    <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
      <span>Accent colour</span>
      <input
        type="color"
        aria-label="Accent colour"
        value={color}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="h-8 w-10 cursor-pointer rounded border border-[var(--border-strong)] bg-transparent p-0.5"
      />
      <output
        aria-live="polite"
        className="min-w-16 font-mono text-[var(--foreground)]"
      >
        {color.toUpperCase()}
      </output>
    </label>
  );
}
