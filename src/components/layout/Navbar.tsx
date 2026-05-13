"use client";

import { useTheme } from "@/components/ui/ThemeProvider";
import {
  Home,
  Image,
  Video,
  Wand2,
  Pen,
  Type,
  Folder,
  Bell,
  Settings,
  Sun,
  Moon,
  ChevronDown,
  HelpCircle,
  LayoutGrid,
} from "lucide-react";
import clsx from "clsx";

const navIcons = [
  { icon: Home, label: "Home", active: true },
  { icon: Image, label: "Image" },
  { icon: Video, label: "Video" },
  { icon: Wand2, label: "Enhance" },
  { icon: Pen, label: "Edit" },
  { icon: Type, label: "Text" },
  { icon: Folder, label: "Files" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between px-4 h-14">
        {/* Left: Logo + Username */}
        <div className="flex items-center gap-3 min-w-[160px]">
          <div
            className="flex items-center justify-center w-7 h-7 rounded-lg"
            style={{ backgroundColor: "#1a1a2e" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                fill="#6366f1"
                opacity="0.3"
              />
              <path
                d="M8 12l3 3 5-5"
                stroke="#818cf8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <button
            className="flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity"
            style={{ color: "var(--text)" }}
          >
            <span>benevolentNimbleSat</span>
            <ChevronDown size={14} style={{ color: "var(--subtext)" }} />
          </button>
        </div>

        {/* Center: Nav Icons */}
        <nav className="flex items-center gap-1 bg-black/20 dark:bg-white/5 rounded-xl px-2 py-1.5">
          {navIcons.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              title={label}
              className={clsx(
                "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200",
                active
                  ? "bg-white/10 text-white"
                  : "hover:bg-white/5 text-gray-500 hover:text-gray-300"
              )}
            >
              <Icon size={16} />
            </button>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 min-w-[160px] justify-end">
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-80"
            style={{ color: "var(--subtext)" }}
          >
            <LayoutGrid size={14} />
            <span>Gallery</span>
          </button>
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-80"
            style={{ color: "var(--subtext)" }}
          >
            <HelpCircle size={14} />
            <span>Support</span>
          </button>
          <button
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:bg-white/5"
            style={{ color: "var(--subtext)" }}
          >
            <Bell size={16} />
          </button>
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:bg-white/5"
            style={{ color: "var(--subtext)" }}
            title="Toggle theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:opacity-80 transition-opacity">
            B
          </div>
        </div>
      </div>
    </header>
  );
}
