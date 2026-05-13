"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

const slides = [
  {
    id: 1,
    tag: "NEW IMAGE MODEL",
    title: "WAN 2.2 Image generation",
    description:
      "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    cta: "Try WAN 2.2",
    gradient: "from-slate-900 via-slate-800 to-slate-900",
    accent: "#6366f1",
    images: [
      { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop", alt: "portrait" },
      { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop", alt: "landscape" },
      { src: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&h=400&fit=crop", alt: "anime" },
    ],
  },
  {
    id: 2,
    tag: "OPEN SOURCE MODEL",
    title: "FLUX.1 Krea",
    description:
      "We're making the weights to our FLUX.1 Krea model open-source. Download and run our model weights, read the technical report, or generate with it in Krea Image.",
    cta: "Try FLUX.1",
    gradient: "from-amber-950 via-stone-900 to-slate-900",
    accent: "#f59e0b",
    images: [
      { src: "https://images.unsplash.com/photo-1621784563330-caee0b138a00?w=300&h=400&fit=crop", alt: "bottle" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=400&fit=crop", alt: "product" },
      { src: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=300&h=400&fit=crop", alt: "art" },
    ],
  },
  {
    id: 3,
    tag: "NEW FEATURE",
    title: "Realtime AI Canvas",
    description:
      "Experience instant AI rendering on a canvas with real-time feedback loops. Draw and watch AI transform your sketches instantly.",
    cta: "Try Realtime",
    gradient: "from-emerald-950 via-teal-900 to-slate-900",
    accent: "#10b981",
    images: [
      { src: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=300&h=400&fit=crop", alt: "canvas" },
      { src: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=300&h=400&fit=crop", alt: "art" },
      { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=400&fit=crop", alt: "digital" },
    ],
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (animating) return;
      setAnimating(true);
      setActive(index);
      setTimeout(() => setAnimating(false), 400);
    },
    [animating]
  );

  const prev = () => goTo((active - 1 + slides.length) % slides.length);
  const next = () => goTo((active + 1) % slides.length);

  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(interval);
  });

  const slide = slides[active];

  return (
    <section className="px-6 pt-6 pb-4">
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{ minHeight: 340 }}
      >
        {/* Background gradient */}
        <div
          className={clsx(
            "absolute inset-0 bg-gradient-to-br transition-all duration-700",
            slide.gradient
          )}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 flex items-stretch h-full">
          {/* Left: Text */}
          <div className="flex-1 p-8 flex flex-col justify-between">
            <div>
              <span
                className="text-xs font-semibold tracking-widest uppercase mb-3 block opacity-60"
                style={{ color: slide.accent }}
              >
                {slide.tag}
              </span>
              <h2
                className={clsx(
                  "text-3xl font-bold text-white mb-3 leading-tight transition-all duration-400",
                  animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
                )}
              >
                {slide.title}
              </h2>
              <p
                className={clsx(
                  "text-sm text-white/60 max-w-md leading-relaxed transition-all duration-400 delay-75",
                  animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
                )}
              >
                {slide.description}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
                style={{ backgroundColor: slide.accent }}
              >
                {slide.cta}
              </button>
            </div>
          </div>

          {/* Right: Images */}
          <div className="w-[55%] flex items-center justify-end pr-6 py-6 gap-3">
            {slide.images.map((img, i) => (
              <div
                key={i}
                className={clsx(
                  "rounded-xl overflow-hidden flex-shrink-0 transition-all duration-500",
                  i === 1 ? "h-56 w-36" : "h-44 w-28",
                  animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 left-8 flex items-center gap-3 z-20">
          {/* Dots */}
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={clsx(
                  "rounded-full transition-all duration-300",
                  i === active
                    ? "w-5 h-1.5 bg-white"
                    : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                )}
              />
            ))}
          </div>
        </div>

        {/* Arrow buttons */}
        <div className="absolute bottom-4 right-4 flex gap-2 z-20">
          <button
            onClick={prev}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
