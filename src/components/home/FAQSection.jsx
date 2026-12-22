"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Plus,
    Minus,
    Package,
    Layers,
    ShieldCheck,
    Settings,
    Wrench,
    Headphones,
    GraduationCap,
    ClipboardCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
    {
        question: "Where do we find bathroom stalls and what are they?",
        answer:
            "Toilet stalls are division systems that are used to provide distinct and private places in common washrooms. They are often installed in offices, shopping malls, schools, hospitals, hotels, factories, airports and other commercial institutions.",
        icon: Package,
    },
    {
        question: "What are the bathroom stalls made out of?",
        answer:
            "Toilet cubicles can be made of materials such as compact laminate, aluminium, stainless steel and nylon, depending on the product range and project needs. Megha Systems has a range of alternatives in its Maxi, Duro, Neo and Kiddiez collections.",
        icon: Layers,
    },
    {
        question: "Can I get toilet cubicles customised to suit my washroom design?",
        answer:
            "Yes. Depending on your chosen product range, you can select different colours, finishes, panel options and layouts to match your washroom interiors and available space.",
        icon: ShieldCheck,
    },
    {
        question: "Does Megha Systems do toilet cubicle installation?",
        answer:
            "Yes. Megha Systems also provides installation along with its toilet cubicle solutions. We will assist with measuring, planning, fitting and final installation.",
        icon: Settings,
    },
    {
        question: "Are washroom toilet cubicles appropriate for high traffic areas?",
        answer:
            "Yes. Toilet cubicle systems made from appropriate materials and sturdy hardware are suited for high traffic environments such as malls, workplaces, airports, schools and factories.",
        icon: Wrench,
    },
    {
        question: "What is the guarantee period on Megha Systems toilet cubicles?",
        answer:
            "Warranty coverage will be determined by the product chosen and its relevant stipulations. Contact our team to confirm the warranty length and conditions for your chosen toilet cubicle series.",
        icon: ShieldCheck,
    },
    {
        question: "Which toilet cubicles are good for schools?",
        answer:
            "The Kiddiez and Kiddiez Pro lines are designed to answer the washroom needs for youngsters. Another alternative to consider, depending on the project’s specs, is Nylon Kiddiez.",
        icon: GraduationCap,
    },
    {
        question: "Are urinal modesty panels manufactured by Megha Systems?",
        answer:
            "Yes. Megha Systems makes urinal modesty panels that enable privacy in shared commercial and institutional washrooms.",
        icon: Layers,
    },
    {
        question: "How do I choose the correct toilet cubicle for my project?",
        answer:
            "The appropriate choice for you will depend on your washroom size, anticipated use, budget, design choices and material needs. Let our specialists assist you choose an appropriate product selection.",
        icon: ClipboardCheck,
    },
    {
        question: "How do I obtain a quotation for bathroom cubicles?",
        answer:
            "You can reach Megha Systems through the website, phone or WhatsApp. Share your project location, estimated measurements and requirements to obtain assistance with your query.",
        icon: Headphones,
    },
];

function FAQCard({ item, index, active, onToggle }) {
    const isOpen = active === index;

    return (
        <div
            className={`faq-card group relative overflow-hidden rounded-[20px] border bg-[var(--surface)] transition-all duration-500 ${isOpen
                ? "border-[var(--primary)] shadow-[0_15px_35px_rgba(0,0,0,0.07)]"
                : "border-[var(--border-color)] shadow-[0_8px_24px_rgba(0,0,0,0.035)]"
                }`}
        >
            <div className="absolute inset-y-0 left-0 w-[4px] bg-[var(--primary)]" />

            <button
                type="button"
                onClick={() => onToggle(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-3 md:py-5 text-left sm:px-6"
            >
                <h3 className="text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-base">
                    {item.question}
                </h3>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)]/10 text-[var(--secondary)] transition-transform duration-300 group-hover:rotate-90">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
            </button>

            <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ${isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
            >
                <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-[13px] md:leading-6 text-[var(--text-secondary)] sm:px-6">
                        {item.answer}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function FAQSection() {
    const sectionRef = useRef(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".faq-heading", {
                opacity: 0,
                y: 40,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".faq-heading",
                    start: "top 85%",
                    once: true,
                },
            });

            gsap.from(".faq-card", {
                // opacity: 0,
                y: 35,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".faq-layout",
                    start: "top 80%",
                    once: true,
                },
            });

            gsap.from(".faq-center", {
                opacity: 0,
                scale: 0.8,
                duration: 1.1,
                ease: "back.out(1.3)",
                scrollTrigger: {
                    trigger: ".faq-center",
                    start: "top 85%",
                    once: true,
                },
            });

            gsap.to(".faq-rotating-ring", {
                rotation: 360,
                duration: 35,
                repeat: -1,
                ease: "none",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[var(--background)] py-6 lg:py-16"
        >
            {/* DECORATIVE CORNERS */}
            <div className="pointer-events-none absolute -left-28 -top-28 h-72 w-72 rounded-full border-[45px] border-[var(--secondary)]/10" />
            <div className="pointer-events-none absolute -bottom-36 -right-24 h-80 w-80 rounded-full border-[50px] border-[var(--accent)]/15" />

            <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
                {/* HEADING */}
                <div className="faq-heading mb-6 md:mb-10 text-center">
                    <div className="mb-2 flex items-center justify-center gap-4">
                        <span className="h-[2px] w-10 bg-[var(--secondary)]" />
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--secondary)]">
                            FAQ
                        </span>
                        <span className="h-[2px] w-10 bg-[var(--secondary)]" />
                    </div>

                    <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.06em] text-[var(--text-primary)]">
                        Frequently Asked{" "}
                        <span className="text-[var(--secondary)]">
                            Questions
                        </span>
                    </h2>
                </div>

                {/* MAIN FAQ LAYOUT */}
                <div className="faq-layout grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] md:gap-6">
                    {/* LEFT FAQS */}
                    <div className="flex flex-col gap-3 md:gap-5">
                        {FAQS.slice(0, 5).map((item, index) => (
                            <FAQCard
                                key={item.question}
                                item={item}
                                index={index}
                                active={active}
                                onToggle={setActive}
                            />
                        ))}
                    </div>

                    {/* CENTER IMAGE */}
                    <div className="faq-center relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center">
                        {/* Dotted decoration */}
                        <div
                            className="absolute inset-0 rounded-full opacity-30"
                            style={{
                                backgroundImage:
                                    "radial-gradient(var(--secondary) 1.5px, transparent 1.5px)",
                                backgroundSize: "14px 14px",
                                maskImage:
                                    "radial-gradient(circle, transparent 50%, black 70%)",
                            }}
                        />

                        {/* ROTATING RING */}
                        <div className="faq-rotating-ring absolute inset-[5%] rounded-full border-[15px] border-dashed border-[var(--primary)]/70 border-r-[var(--primary)] border-b-[var(--primary)]" />

                        {/* INNER IMAGE */}
                        <div className="relative z-10 h-[72%] w-[72%] overflow-hidden rounded-full border-[8px] border-white shadow-[0_20px_60px_rgba(0,0,0,0.13)]">
                            <Image
                                unoptimized
                                src="/products/Maxi.webp"
                                alt="Modern teal restroom cubicle installation"
                                fill
                                sizes="(max-width: 1024px) 75vw, 350px"
                                className="object-cover"
                            />
                        </div>

                        {/* FLOATING ICONS */}
                        <div className="absolute left-[8%] top-[15%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <Package size={23} />
                        </div>

                        <div className="absolute right-[7%] top-[17%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <Settings size={23} />
                        </div>

                        <div className="absolute left-[1%] top-[48%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <Layers size={23} />
                        </div>

                        <div className="absolute right-[1%] top-[48%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <Wrench size={23} />
                        </div>

                        <div className="absolute bottom-[10%] left-[12%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <ShieldCheck size={23} />
                        </div>

                        <div className="absolute bottom-[10%] right-[12%] z-20 flex h-14 w-14 items-center justify-center rounded-full border-[4px] border-white bg-[var(--primary)] text-white shadow-lg">
                            <Headphones size={23} />
                        </div>
                    </div>

                    {/* RIGHT FAQS */}
                    <div className="flex flex-col gap-3 md:gap-5">
                        {FAQS.slice(5).map((item, index) => (
                            <FAQCard
                                key={item.question}
                                item={item}
                                index={index + 5}
                                active={active}
                                onToggle={setActive}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
