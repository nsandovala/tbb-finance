"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeControl.module.css";

const STORAGE_KEY = "amon-theme";
const VALUES = ["auto", "light", "dark"] as const;
type ThemeValue = (typeof VALUES)[number];

const LABELS: Record<ThemeValue, string> = {
  auto: "Auto",
  light: "Claro",
  dark: "Oscuro",
};

function initialTheme(): ThemeValue {
  if (typeof document === "undefined") return "auto";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark" || attr === "auto") return attr;
  return "auto";
}

export default function ThemeControl() {
  const [theme, setTheme] = useState<ThemeValue>(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // storage unavailable; theme still applied via DOM attribute
    }
  }, [theme]);

  return (
    <div className={styles.group} role="group" aria-label="Apariencia">
      {VALUES.map((value) => (
        <button
          key={value}
          type="button"
          className={styles.button}
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
        >
          {LABELS[value]}
        </button>
      ))}
    </div>
  );
}
