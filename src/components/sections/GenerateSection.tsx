"use client";

import clsx from "clsx";

interface Tool {
  icon: string;
  name: string;
  description: string;
  badge?: string;
  color: string;
}

const tools: Tool[] = [
  {
    icon: "🖼️",
    name: "Image",
    description: "Generate images with custom styles in Flux and Ideogram.",
    badge: "New",
    color: "from-violet-600 to-indigo-600",
  },
  {
    icon: "🎬",
    name: "Video",
    description: "Generate videos with Haiku, Pika, Runway, Luma, and more.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: "⚡",
    name: "Realtime",
    description: "Realtime AI rendering on a canvas. Instant feedback loops.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: "✨",
    name: "Enhancer",
    description: "Upscale and enhance images and videos up to 22K.",
    badge: "New",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: "✏️",
    name: "Edit",
    description: "Add objects, change style, or expand images and generations.",
    badge: "New",
    color: "from-fuchsia-500 to-purple-600",
  },
  {
    icon: "🎵",
    name: "Video Lipsync",
    description: "Lip sync any video to any audio.",
    badge: "New",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: "🕺",
    name: "Motion Transfer",
    description: "Animate images and generate motion.",
    badge: "New",
    color: "from-lime-500 to-green-600",
  },
  {
    icon: "🧠",
    name: "Train",
    description: "Teach Krea to replicate your style, products, or characters.",
    color: "from-sky-500 to-blue-600",
  },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div
      className="group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.02]"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Icon */}
      <div
        className={clsx(
          "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-lg bg-gradient-to-br",
          tool.color
        )}
      >
        <span>{tool.icon}</span>
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span
            className="text-sm font-semibold"
            style={{ color: "var(--text)" }}
          >
            {tool.name}
          </span>
          {tool.badge && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              {tool.badge}
            </span>
          )}
        </div>
        <p
          className="text-xs leading-relaxed line-clamp-2"
          style={{ color: "var(--subtext)" }}
        >
          {tool.description}
        </p>
      </div>

      {/* Open button */}
      <button
        className="flex-shrink-0 text-xs font-medium px-3 py-1 rounded-lg border transition-all duration-200 opacity-0 group-hover:opacity-100"
        style={{
          borderColor: "var(--muted)",
          color: "var(--text)",
          backgroundColor: "var(--surface)",
        }}
      >
        Open
      </button>
    </div>
  );
}

export default function GenerateSection() {
  return (
    <section className="px-6 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold" style={{ color: "var(--text)" }}>
          Generate
        </h2>
        <button
          className="text-xs font-medium hover:underline transition-all"
          style={{ color: "var(--accent)" }}
        >
          ∨ Show all
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
