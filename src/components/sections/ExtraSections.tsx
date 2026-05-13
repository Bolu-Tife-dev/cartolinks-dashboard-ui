"use client";

interface SectionItem {
  icon: string;
  name: string;
  description: string;
  badge?: string;
  color: string;
}

const editTools: SectionItem[] = [
  {
    icon: "🔍",
    name: "Upscale",
    description: "Enhance resolution up to 22K with AI upscaling.",
    badge: "New",
    color: "from-violet-600 to-indigo-600",
  },
  {
    icon: "🎭",
    name: "Background Remove",
    description: "Remove backgrounds from any image instantly.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: "🖌️",
    name: "Inpaint",
    description: "Edit specific areas of an image with AI brushes.",
    badge: "New",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: "🔄",
    name: "Style Transfer",
    description: "Apply artistic styles from reference images.",
    color: "from-cyan-500 to-blue-600",
  },
];

const exploreTools: SectionItem[] = [
  {
    icon: "🌐",
    name: "Community Feed",
    description: "Discover creations from the Krea community worldwide.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: "🏆",
    name: "Featured",
    description: "Curated top-quality generations picked by the team.",
    badge: "New",
    color: "from-amber-400 to-yellow-600",
  },
  {
    icon: "📚",
    name: "Templates",
    description: "Start faster with professionally crafted templates.",
    color: "from-sky-500 to-blue-600",
  },
  {
    icon: "🎨",
    name: "Styles",
    description: "Browse and use popular trained styles from creators.",
    badge: "New",
    color: "from-fuchsia-500 to-purple-600",
  },
];

function MiniCard({ item }: { item: SectionItem }) {
  return (
    <div
      className="group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.02]"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base bg-gradient-to-br ${item.color}`}
      >
        {item.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
            {item.name}
          </span>
          {item.badge && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              {item.badge}
            </span>
          )}
        </div>
        <p className="text-xs line-clamp-1" style={{ color: "var(--subtext)" }}>
          {item.description}
        </p>
      </div>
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

function SubSection({
  title,
  items,
}: {
  title: string;
  items: SectionItem[];
}) {
  return (
    <section className="px-6 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold" style={{ color: "var(--text)" }}>
          {title}
        </h2>
        <button
          className="text-xs font-medium hover:underline"
          style={{ color: "var(--accent)" }}
        >
          ∨ Show all
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {items.map((item) => (
          <MiniCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function ExtraSections() {
  return (
    <>
      <SubSection title="Edit" items={editTools} />
      <SubSection title="Explore" items={exploreTools} />
    </>
  );
}
