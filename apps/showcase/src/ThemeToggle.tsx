import React from "react";
import { useTheme, cn } from "@axiom-ui/react";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 w-fit">
      {(["light", "dark", "brand"] as const).map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className={cn(
            "px-4 py-1 text-xs font-semibold rounded-full transition-all capitalize",
            theme === t ? "bg-blue-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
          )}
        >
          {t}
        </button>
      ))}
    </div>
  );
};
