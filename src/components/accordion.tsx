import { useState } from "react";
import type { QA } from "../types";

const Accordion = ({ qa }: { qa: QA }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenToggle = (state: boolean) => {
    setIsOpen(state);
  };
  return (
    <div className="py-3 px-2">
      <div className="flex items-center gap-5 justify-between font-bold text-lg sm:text-xl">
        <p>{qa.question}</p>
        {isOpen ? (
          <button
            className="text-2xl sm:text-4xl cursor-pointer"
            onClick={() => handleOpenToggle(false)}
          >
            &#8722;
          </button>
        ) : (
          <button
            className="text-2xl sm:text-4xl cursor-pointer"
            onClick={() => handleOpenToggle(true)}
          >
            &#43;
          </button>
        )}
      </div>
      <div
        className={`transition-all duration-300 ease-in-out transform ${
          isOpen
            ? "opacity-100 scale-100 h-auto py-3"
            : "opacity-0 scale-95 h-0 overflow-hidden py-0"
        }`}
      >
        <p>{qa.answer}</p>
      </div>
    </div>
  );
};

export default Accordion;
