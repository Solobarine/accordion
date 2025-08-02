import { useEffect, useRef, useState } from "react";
import type { Theme } from "../types";

const ThemeToggle = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : "system";
  });
  const [showThemeOptions, setShowThemeOptions] = useState(false);

  const toggleTheme = (theme: Theme) => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else if (theme === "light") {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      localStorage.removeItem("theme");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
    }
  };

  const handleThemeToggle = (theme: Theme) => {
    setTheme(theme);
    setShowThemeOptions(false);
  };

  useEffect(() => {
    toggleTheme(theme);
  }, [theme]);

  return (
    <div ref={ref} tabIndex={0} className="fixed bottom-3 right-3">
      <button
        className="bg-zinc-400 w-12 h-12 aspect-square rounded-full text-xl font-bold"
        onClick={() => setShowThemeOptions(true)}
      >
        {theme == "light" ? <>&#9728;</> : <>&#10037;</>}
      </button>
      {showThemeOptions && (
        <div className="absolute bottom-0 right-0 flex flex-col items-start gap-2 bg-zinc-300 text-zinc-800 text-sm font-semibold p-2 h-24 aspect-square rounded-md shadow-lg">
          <button onClick={() => handleThemeToggle("light")}>
            &#9728; Light
          </button>
          <button onClick={() => handleThemeToggle("dark")}>
            &#10037; Dark
          </button>
          <button onClick={() => handleThemeToggle("system")}>
            &#10061; System
          </button>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
