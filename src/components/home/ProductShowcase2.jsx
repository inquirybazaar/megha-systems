
"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Premium Toilet Cubicles",
    category: "CLASSIC RANGE",
    image: "/products/Black Maxi.webp",
  },
  {
    id: 2,
    name: "Designer Cubicle Systems",
    category: "LUXE RANGE",
    image: "/products/Cielo.webp",
  },
  {
    id: 3,
    name: "Compact Restroom Cubicles",
    category: "URINAL PARTITIONS",
    image: "/products/Commercial Urinal Partitions.webp",
  },
  {
    id: 4,
    name: "Luxury Washroom Partitions",
    category: "CLASSIC RANGE",
    image: "/products/Cubi Doorz.webp",
  },
  {
    id: 5,
    name: "Commercial Toilet Cubicles",
    category: "CLASSIC RANGE",
    image: "/products/duro pro toilet cubicles.webp",
  },
  {
    id: 6,
    name: "Modern Cubicle Solutions",
    category: "CLASSIC RANGE",
    image: "/products/Duro-Toilet-Cubicles.webp",
  },
  {
    id: 7,
    name: "Elegant Restroom Interiors",
    category: "KIDS RANGE",
    image: "/products/Kiddiez Pro.webp",
  },
  {
    id: 8,
    name: "High-Performance Partitions",
    category: "KIDS RANGE",
    image: "/products/Kiddiez.webp",
  },
  {
    id: 9,
    name: "High-Performance Partitions",
    category: "KIDS RANGE",
    image: "/products/kids2.webp",
  },
  {
    id: 10,
    name: "High-Performance Partitions",
    category: "CLASSIC RANGE",
    image: "/products/Luron.webp",
  },
  {
    id: 11,
    name: "High-Performance Partitions",
    category: "CLASSIC RANGE",
    image: "/products/Maxi Pro.webp",
  },
  {
    id: 12,
    name: "High-Performance Partitions",
    category: "CLASSIC RANGE",
    image: "/products/Maxi.webp",
  },
  {
    id: 13,
    name: "High-Performance Partitions",
    category: "CLASSIC RANGE",
    image: "/products/Neo.webp",
  },
  {
    id: 14,
    name: "High-Performance Partitions",
    category: "LUXE RANGE",
    image: "/products/Premia.webp",
  },
  {
    id: 15,
    name: "High-Performance Partitions",
    category: "LUXE RANGE",
    image: "/products/Rove.webp",
  },
];

// Desktop staircase configuration
const columns = [
  {
    offset: 470,
    heights: [220, 250],
  },
  {
    offset: 370,
    heights: [240, 200],
  },
  {
    offset: 260,
    heights: [200, 240, 200],
  },
  {
    offset: 160,
    heights: [180, 250, 220],
  },
  {
    offset: 65,
    heights: [250, 260, 200],
  },
  {
    offset: 0,
    heights: [270, 290],
  },
];

// Mobile staircase configuration (padding in pixels)
const mobileColumns = [
  { offset: 70, heights: [170, 190, 180] },
  { offset: 35, heights: [170, 190, 180] },
  { offset: 0, heights: [170, 190, 180] },
];

// Animated Product Card
function ProductCard({ index, height, isVisible }) {
  const [activeIndex, setActiveIndex] = useState(
    index % products.length
  );

  const [isHovered, setIsHovered] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible || isHovered || reduceMotion) return;

    const timer = setInterval(() => {
      setActiveIndex(
        (prev) => (prev + 7) % products.length
      );
    }, 3000 + (index % 7) * 500);

    return () => clearInterval(timer);
  }, [index, isVisible, isHovered, reduceMotion]);

  const product = products[activeIndex];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative w-full shrink-0 overflow-hidden rounded-[16px] bg-[#262626] lg:rounded-[20px]"
      style={{ height }}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={product.id}
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 767px) 33vw, 18vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Product Information */}
      <div className="absolute inset-x-0 bottom-0 z-10 translate-y-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent px-4 pb-4 pt-12 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="text-[9px] font-semibold tracking-[0.15em] text-[#F58220] lg:text-[10px]">
         
        </span>

        <h3 className="mt-1 text-xs font-medium leading-snug text-white lg:text-sm">
          {product.category}
        </h3>
      </div>
    </div>
  );
}

// Main Showcase Section
export default function ProductShowcase2() {
  const sectionRef = useRef(null);

  const isVisible = useInView(sectionRef, {
    amount: 0.1,
  });

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-[#111111] text-white"
    >
      <div className="relative mx-auto max-w-[1920px] md:h-[680px] lg:h-[780px] xl:h-[850px]">

        {/* ================= HEADING ================= */}

        <div className="relative z-20 px-6 pb-2 pt-12 sm:px-10 md:absolute md:left-[7%] md:top-[7%] md:max-w-[48%] md:p-0">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F58220]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F58220] sm:text-xs">
                Explore Our Collection
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-[38px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[48px] lg:text-[60px] ">
             Toilet Cubicles Designed 
              <br />
              for Every Space
            </h2>

            <p className="hidden">
              What makes this different is you need convenient cabins for an animated commercial installation or premium partitions for a luxurious inside, mega systems offers solutions match your position, design, and budget preferences. Here's the thing: the real advantage is each laundry way has different requirements and functionality combined with aesthetic appeal. Need to know the best part? Facing challenges? With this, you can have this.
            </p>

            {/* Description */}
            <p className="mt-4 max-w-[390px] text-sm leading-6 text-white/60 lg:text-base">
              Let me break it down: our range of hellenic toilets, premium dream parties, children's kitchens and final fashion panels. Each serial is designed.

            </p>

            {/* CTA Button */}
            <Link
              href="/products"
              className="group mt-3 inline-flex items-center gap-4 rounded-full bg-[#a8733d] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Explore Our Products

              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <path
                  d="M7 17L17 7M7 7H17V17"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* ================= DESKTOP GALLERY ================= */}

        <div className="absolute inset-0 hidden overflow-hidden md:block">

          <div className="absolute -left-[6%] -right-[3%] top-5 grid grid-cols-6 items-start gap-2.5 lg:gap-3 xl:gap-4">

            {columns.map((column, columnIndex) => {
              const startIndex = columns
                .slice(0, columnIndex)
                .reduce(
                  (total, item) =>
                    total + item.heights.length,
                  0
                );

              return (
                <motion.div
                  key={columnIndex}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: columnIndex * 0.1,
                  }}
                  className="flex min-w-0 flex-col gap-2.5 lg:gap-3 xl:gap-4"
                  style={{
                    paddingTop: column.offset,
                  }}
                >
                  {column.heights.map(
                    (height, cardIndex) => (
                      <ProductCard
                        key={`${columnIndex}-${cardIndex}`}
                        index={startIndex + cardIndex}
                        height={height}
                        isVisible={isVisible}
                      />
                    )
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= MOBILE GALLERY ================= */}

        <div className="relative mt-8 h-[460px] overflow-hidden sm:h-[520px] md:hidden">

          <div className="absolute -left-2 -right-2 top-0 grid grid-cols-3 items-start gap-2">

            {mobileColumns.map((column, columnIndex) => (
              <div
                key={columnIndex}
                className="flex min-w-0 flex-col gap-2"
                style={{ paddingTop: column.offset }}
              >
                {column.heights.map((height, cardIndex) => (
                  <ProductCard
                    key={`${columnIndex}-${cardIndex}`}
                    index={mobileColumns.slice(0, columnIndex).reduce((total, item) => total + item.heights.length, 0) + cardIndex}
                    height={height}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ================= BOTTOM GRADIENT ================= */}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#111111] to-transparent" />

      </div>
    </section>
  );
}
