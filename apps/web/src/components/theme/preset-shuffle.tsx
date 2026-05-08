"use client";

import * as React from "react";
import { ShuffleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "atomy-q-shadcn-preset";

type PresetTokens = Record<string, string>;

const presets = [
  {
    label: "Nova",
    className: "preset-nova",
    light: {
      "--primary": "oklch(0.457 0.24 277.023)",
      "--primary-foreground": "oklch(0.962 0.018 272.314)",
      "--accent": "oklch(0.457 0.24 277.023)",
      "--accent-foreground": "oklch(0.962 0.018 272.314)",
      "--ring": "oklch(0.611 0.215 277.117)",
      "--chart-1": "oklch(0.61 0.218 292.717)",
      "--chart-2": "oklch(0.541 0.281 293.009)",
      "--chart-3": "oklch(0.606 0.25 292.717)",
      "--chart-4": "oklch(0.679 0.174 276.935)",
      "--chart-5": "oklch(0.785 0.115 274.713)",
      "--sidebar-primary": "oklch(0.511 0.262 276.966)",
      "--sidebar-primary-foreground": "oklch(0.962 0.018 272.314)",
    },
    dark: {
      "--primary": "oklch(0.585 0.233 277.117)",
      "--primary-foreground": "oklch(0.962 0.018 272.314)",
      "--accent": "oklch(0.585 0.233 277.117)",
      "--accent-foreground": "oklch(0.962 0.018 272.314)",
      "--ring": "oklch(0.585 0.233 277.117)",
      "--chart-1": "oklch(0.61 0.218 292.717)",
      "--chart-2": "oklch(0.541 0.281 293.009)",
      "--chart-3": "oklch(0.606 0.25 292.717)",
      "--chart-4": "oklch(0.679 0.174 276.935)",
      "--chart-5": "oklch(0.785 0.115 274.713)",
      "--sidebar-primary": "oklch(0.585 0.233 277.117)",
      "--sidebar-primary-foreground": "oklch(0.962 0.018 272.314)",
    },
  },
  {
    label: "Vega",
    className: "preset-vega",
    light: {
      "--primary": "oklch(0.514 0.118 184.704)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--accent": "oklch(0.514 0.118 184.704)",
      "--accent-foreground": "oklch(0.985 0 0)",
      "--ring": "oklch(0.6 0.118 184.704)",
      "--chart-1": "oklch(0.514 0.118 184.704)",
      "--chart-2": "oklch(0.55 0.11 164.2)",
      "--chart-3": "oklch(0.62 0.12 198.1)",
      "--chart-4": "oklch(0.72 0.1 210.3)",
      "--chart-5": "oklch(0.78 0.08 146.4)",
      "--sidebar-primary": "oklch(0.514 0.118 184.704)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      "--primary": "oklch(0.68 0.12 184.704)",
      "--primary-foreground": "oklch(0.145 0 0)",
      "--accent": "oklch(0.68 0.12 184.704)",
      "--accent-foreground": "oklch(0.145 0 0)",
      "--ring": "oklch(0.68 0.12 184.704)",
      "--chart-1": "oklch(0.68 0.12 184.704)",
      "--chart-2": "oklch(0.64 0.11 164.2)",
      "--chart-3": "oklch(0.7 0.12 198.1)",
      "--chart-4": "oklch(0.76 0.1 210.3)",
      "--chart-5": "oklch(0.81 0.08 146.4)",
      "--sidebar-primary": "oklch(0.68 0.12 184.704)",
      "--sidebar-primary-foreground": "oklch(0.145 0 0)",
    },
  },
  {
    label: "Mira",
    className: "preset-mira",
    light: {
      "--primary": "oklch(0.488 0.243 264.376)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--accent": "oklch(0.488 0.243 264.376)",
      "--accent-foreground": "oklch(0.985 0 0)",
      "--ring": "oklch(0.58 0.21 264.376)",
      "--chart-1": "oklch(0.488 0.243 264.376)",
      "--chart-2": "oklch(0.56 0.2 247.8)",
      "--chart-3": "oklch(0.64 0.16 226.2)",
      "--chart-4": "oklch(0.72 0.12 210.4)",
      "--chart-5": "oklch(0.8 0.09 197.6)",
      "--sidebar-primary": "oklch(0.488 0.243 264.376)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      "--primary": "oklch(0.651 0.19 264.376)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--accent": "oklch(0.651 0.19 264.376)",
      "--accent-foreground": "oklch(0.985 0 0)",
      "--ring": "oklch(0.651 0.19 264.376)",
      "--chart-1": "oklch(0.651 0.19 264.376)",
      "--chart-2": "oklch(0.68 0.17 247.8)",
      "--chart-3": "oklch(0.72 0.14 226.2)",
      "--chart-4": "oklch(0.77 0.11 210.4)",
      "--chart-5": "oklch(0.82 0.09 197.6)",
      "--sidebar-primary": "oklch(0.651 0.19 264.376)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
  },
  {
    label: "Lyra",
    className: "preset-lyra",
    light: {
      "--primary": "oklch(0.55 0.21 19.57)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--accent": "oklch(0.55 0.21 19.57)",
      "--accent-foreground": "oklch(0.985 0 0)",
      "--ring": "oklch(0.62 0.18 19.57)",
      "--chart-1": "oklch(0.55 0.21 19.57)",
      "--chart-2": "oklch(0.61 0.18 35.4)",
      "--chart-3": "oklch(0.68 0.15 52.2)",
      "--chart-4": "oklch(0.72 0.12 330.1)",
      "--chart-5": "oklch(0.79 0.09 305.8)",
      "--sidebar-primary": "oklch(0.55 0.21 19.57)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      "--primary": "oklch(0.68 0.18 19.57)",
      "--primary-foreground": "oklch(0.145 0 0)",
      "--accent": "oklch(0.68 0.18 19.57)",
      "--accent-foreground": "oklch(0.145 0 0)",
      "--ring": "oklch(0.68 0.18 19.57)",
      "--chart-1": "oklch(0.68 0.18 19.57)",
      "--chart-2": "oklch(0.72 0.15 35.4)",
      "--chart-3": "oklch(0.76 0.13 52.2)",
      "--chart-4": "oklch(0.74 0.12 330.1)",
      "--chart-5": "oklch(0.8 0.09 305.8)",
      "--sidebar-primary": "oklch(0.68 0.18 19.57)",
      "--sidebar-primary-foreground": "oklch(0.145 0 0)",
    },
  },
  {
    label: "Maia",
    className: "preset-maia",
    light: {
      "--primary": "oklch(0.57 0.16 85.87)",
      "--primary-foreground": "oklch(0.145 0 0)",
      "--accent": "oklch(0.57 0.16 85.87)",
      "--accent-foreground": "oklch(0.145 0 0)",
      "--ring": "oklch(0.62 0.14 85.87)",
      "--chart-1": "oklch(0.57 0.16 85.87)",
      "--chart-2": "oklch(0.62 0.14 102.6)",
      "--chart-3": "oklch(0.68 0.12 126.2)",
      "--chart-4": "oklch(0.74 0.1 152.3)",
      "--chart-5": "oklch(0.8 0.08 176.5)",
      "--sidebar-primary": "oklch(0.57 0.16 85.87)",
      "--sidebar-primary-foreground": "oklch(0.145 0 0)",
    },
    dark: {
      "--primary": "oklch(0.73 0.14 85.87)",
      "--primary-foreground": "oklch(0.145 0 0)",
      "--accent": "oklch(0.73 0.14 85.87)",
      "--accent-foreground": "oklch(0.145 0 0)",
      "--ring": "oklch(0.73 0.14 85.87)",
      "--chart-1": "oklch(0.73 0.14 85.87)",
      "--chart-2": "oklch(0.75 0.12 102.6)",
      "--chart-3": "oklch(0.78 0.1 126.2)",
      "--chart-4": "oklch(0.81 0.09 152.3)",
      "--chart-5": "oklch(0.84 0.07 176.5)",
      "--sidebar-primary": "oklch(0.73 0.14 85.87)",
      "--sidebar-primary-foreground": "oklch(0.145 0 0)",
    },
  },
  {
    label: "Luma",
    className: "preset-luma",
    light: {
      "--primary": "oklch(0.5 0.14 145.28)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--accent": "oklch(0.5 0.14 145.28)",
      "--accent-foreground": "oklch(0.985 0 0)",
      "--ring": "oklch(0.58 0.12 145.28)",
      "--chart-1": "oklch(0.5 0.14 145.28)",
      "--chart-2": "oklch(0.56 0.13 162.2)",
      "--chart-3": "oklch(0.64 0.11 184.1)",
      "--chart-4": "oklch(0.72 0.1 204.3)",
      "--chart-5": "oklch(0.78 0.08 122.6)",
      "--sidebar-primary": "oklch(0.5 0.14 145.28)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",
    },
    dark: {
      "--primary": "oklch(0.66 0.13 145.28)",
      "--primary-foreground": "oklch(0.145 0 0)",
      "--accent": "oklch(0.66 0.13 145.28)",
      "--accent-foreground": "oklch(0.145 0 0)",
      "--ring": "oklch(0.66 0.13 145.28)",
      "--chart-1": "oklch(0.66 0.13 145.28)",
      "--chart-2": "oklch(0.7 0.11 162.2)",
      "--chart-3": "oklch(0.74 0.1 184.1)",
      "--chart-4": "oklch(0.78 0.09 204.3)",
      "--chart-5": "oklch(0.81 0.07 122.6)",
      "--sidebar-primary": "oklch(0.66 0.13 145.28)",
      "--sidebar-primary-foreground": "oklch(0.145 0 0)",
    },
  },
] as const;

type Preset = (typeof presets)[number];

function findPreset(className: string | null) {
  return presets.find((preset) => preset.className === className) ?? presets[0];
}

function applyTokens(tokens: PresetTokens) {
  for (const [name, value] of Object.entries(tokens)) {
    document.documentElement.style.setProperty(name, value);
  }
}

function applyPreset(preset: Preset, theme: "light" | "dark") {
  const root = document.documentElement;

  root.classList.remove(...presets.map((item) => item.className));
  root.classList.add(preset.className);
  applyTokens(preset[theme]);
}

function subscribeToPreset(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);
  window.addEventListener("atomy-q-preset-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("atomy-q-preset-change", callback);
  };
}

function getPresetSnapshot() {
  if (typeof window === "undefined") {
    return presets[0].className;
  }

  return window.localStorage.getItem(STORAGE_KEY) ?? presets[0].className;
}

function getServerPresetSnapshot() {
  return presets[0].className;
}

function getNextPreset(current: Preset) {
  const available = presets.filter(
    (preset) => preset.className !== current.className,
  );
  const nextIndex = Math.floor(Math.random() * available.length);

  return available[nextIndex] ?? presets[0];
}

export function PresetShuffle() {
  const { resolvedTheme } = useTheme();
  const presetClassName = React.useSyncExternalStore(
    subscribeToPreset,
    getPresetSnapshot,
    getServerPresetSnapshot,
  );
  const currentPreset = findPreset(presetClassName);
  const activeTheme =
    resolvedTheme === "dark" ||
    (resolvedTheme === undefined &&
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"))
      ? "dark"
      : "light";

  React.useEffect(() => {
    applyPreset(currentPreset, activeTheme);
  }, [activeTheme, currentPreset]);

  function handleShuffle() {
    const nextPreset = getNextPreset(currentPreset);

    window.localStorage.setItem(STORAGE_KEY, nextPreset.className);
    window.dispatchEvent(new Event("atomy-q-preset-change"));
    toast.info(`Preset shuffled to ${nextPreset.label}`);
  }

  return (
    <Button
      variant="outline"
      size="sm"
      type="button"
      onClick={handleShuffle}
      aria-label={`Shuffle shadcn preset. Current preset: ${currentPreset.label}`}
    >
      <HugeiconsIcon
        icon={ShuffleIcon}
        strokeWidth={2}
        data-icon="inline-start"
      />
      <span className="hidden xl:inline">{currentPreset.label}</span>
    </Button>
  );
}
