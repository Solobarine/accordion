import { useEffect } from "react";
import Accordion from "./components/accordion";
import ThemeToggle from "./components/theme";

function App() {
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
  }, []);
  const qas = Array.from({ length: 6 }, (_, i) => ({
    question: `Q${i + 1}: ${"Lorem ipsum dolor sit amet?".repeat(1)}`,
    answer:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Harum natus quasi non, aperiam, minima dolores, ipsum voluptatum cum numquam maxime iste placeat accusantium. Voluptas rem maxime, provident quidem natus eveniet sint sunt eaque. Quisquam accusantium sapiente dolore pariatur quae minima?",
  }));
  return (
    <div className="px-4 sm:px-10">
      <h1 className="text-3xl font-semibold text-center my-8 sm:my-20 text-purple-500 dark:text-blue-500">
        Frequently asked questions
      </h1>
      <div className="max-w-4xl mx-auto divide-y-1 border-y-1 divide-zinc-700 dark:divide-zinc-200 border-zinc-700 dark:border-zinc-200 mb-12">
        {qas.map((item, i) => (
          <Accordion key={i} qa={item} />
        ))}
      </div>
      <ThemeToggle />
    </div>
  );
}

export default App;
