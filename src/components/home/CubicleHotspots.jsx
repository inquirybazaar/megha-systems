"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Plus, X, ArrowUpRight } from "lucide-react";

const CUBICLE_LAYERS = [
    {
        id: 0,
        number: 1,
        title: "SS Adjustable Leg",
        subtitle: "Adjustable stainless steel support leg",
        image: "/img/1.webp",
        x: "41.5%",
        y: "85%",
    },
    {
        id: 1,
        number: 2,
        title: "Door Stopper",
        subtitle: "Floor-mounted door protection stopper",
        image: "/img/2.webp",
        x: "59%",
        y: "63%",
    },
    {
        id: 2,
        number: 3,
        title: "Top Rail",
        subtitle: "Strong aluminum top support",
        image: "/img/3.webp",
        x: "50%",
        y: "20%",
    },
    {
        id: 3,
        number: 4,
        title: "U Channel",
        subtitle: "Silver-Ion Surface Shield",
        image: "/img/4.webp",
        x: "95%",
        y: "40%",
    },
    {
        id: 4,
        number: 5,
        title: "Indicator Lock",
        subtitle: "Secure internal privacy locking mechanism",
        image: "/img/5.webp",
        x: "83%",
        y: "55%",
    },
    {
        id: 5,
        number: 6,
        title: "Door Knob",
        subtitle: "Durable stainless steel door knob",
        image: "/img/6.webp",
        x: "11%",
        y: "53%",
    },
];

export default function CubicleHotspots() {
    const sectionRef = useRef(null);
    const [activeId, setActiveId] = useState(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".cubicle-hotspot",
                {
                    opacity: 0,
                    scale: 0.5,
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.12,
                    ease: "back.out(1.7)",
                    delay: 0.3,
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative isolate w-full overflow-visible bg-[#111]"
            onClick={() => setActiveId(null)}
        >
            {/* FULL WIDTH BACKGROUND IMAGE */}
            <div className="relative h-[480px] w-full sm:h-[650px] lg:h-[800px] xl:h-[900px]">
                <Image
                    unoptimized
                    src="/newhotspot.webp"
                    alt="Megha Systems toilet cubicle hardware details"
                    fill
                    sizes="100vw"
                    className="object-cover object-center"
                />

                {/* OVERLAY */}
                <div className="pointer-events-none absolute inset-0 bg-black/10" />

                {/* HOTSPOTS */}
                {CUBICLE_LAYERS.map((item) => {
                    const isActive = activeId === item.id;

                    const xPosition = parseFloat(item.x);
                    const yPosition = parseFloat(item.y);

                    // Horizontal popup alignment
                    const popupAlign =
                        xPosition > 65
                            ? "right"
                            : xPosition < 35
                              ? "left"
                              : "center";

                    // Desktop vertical popup alignment
                    const popupVertical =
                        yPosition > 65 ? "bottom" : "top";

                    return (
                        <div
                            key={item.id}
                            className={`cubicle-hotspot absolute ${
                                isActive ? "z-[100]" : "z-20"
                            }`}
                            style={{
                                left: item.x,
                                top: item.y,
                                transform: "translate(-50%, -50%)",
                            }}
                            onMouseEnter={() => {
                                if (
                                    window.matchMedia(
                                        "(hover: hover) and (pointer: fine)"
                                    ).matches
                                ) {
                                    setActiveId(item.id);
                                }
                            }}
                            onMouseLeave={() => {
                                if (
                                    window.matchMedia(
                                        "(hover: hover) and (pointer: fine)"
                                    ).matches
                                ) {
                                    setActiveId(null);
                                }
                            }}
                            onClick={(event) =>
                                event.stopPropagation()
                            }
                        >
                            {/* HOTSPOT BUTTON */}
                            <button
                                type="button"
                                aria-label={`View ${item.title}`}
                                aria-expanded={isActive}
                                onClick={() => {
                                    setActiveId((previousId) =>
                                        previousId === item.id
                                            ? null
                                            : item.id
                                    );
                                }}
                                className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/25 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 sm:h-12 sm:w-12"
                            >
                                {/* PULSE ANIMATION */}
                                <span
                                    className={`pointer-events-none absolute inset-0 rounded-full border border-white/50 bg-white/20 opacity-40 ${
                                        isActive ? "" : "animate-ping"
                                    }`}
                                />

                                {/* INNER CIRCLE */}
                                <span
                                    className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 sm:h-8 sm:w-8 ${
                                        isActive
                                            ? "bg-[var(--secondary)] text-white"
                                            : "bg-white text-[var(--primary)]"
                                    }`}
                                >
                                    {isActive ? (
                                        <X size={16} />
                                    ) : (
                                        <Plus size={17} />
                                    )}
                                </span>
                            </button>

                            {/* POPUP */}
                            <div
                                className={`absolute z-[9999] w-[200px] transition-all duration-300 sm:w-[290px]

                                    ${
                                        popupVertical === "bottom"
                                            ? "bottom-full pb-3 sm:pb-4"
                                            : "bottom-full pb-3 sm:bottom-auto sm:top-full sm:pb-0 sm:pt-4"
                                    }

                                    ${
                                        popupAlign === "right"
                                            ? "right-0"
                                            : popupAlign === "left"
                                              ? "left-0"
                                              : "left-1/2 -translate-x-1/2"
                                    }

                                    ${
                                        isActive
                                            ? "visible translate-y-0 opacity-100"
                                            : "pointer-events-none invisible translate-y-2 opacity-0"
                                    }
                                `}
                            >
                                <div className="overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_20px_70px_rgba(0,0,0,0.25)] sm:rounded-2xl">
                                    {/* HARDWARE IMAGE */}
                                    <div className="relative h-[110px] w-full bg-[#f4f6f5] sm:h-[165px]">
                                        <Image
                                            unoptimized
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 639px) 200px, 290px"
                                            className="object-contain p-2"
                                        />

                                        {/* NUMBER */}
                                        <span className="absolute left-2 top-2 rounded-md bg-[var(--primary)] px-2.5 py-1 text-[10px] font-bold text-white sm:left-3 sm:top-3 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[11px]">
                                            {String(item.number).padStart(
                                                2,
                                                "0"
                                            )}
                                        </span>
                                    </div>

                                    {/* DETAILS */}
                                    <div className="p-3 sm:p-5">
                                        <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2 sm:gap-3">
                                            <h3 className="text-sm font-semibold tracking-tight text-[var(--primary)] sm:text-lg">
                                                {item.title}
                                            </h3>

                                            <ArrowUpRight
                                                size={18}
                                                className="shrink-0 text-[var(--secondary)]"
                                            />
                                        </div>

                                        <p className="text-[11px] leading-[1.6] text-gray-500 sm:text-sm sm:leading-6">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}