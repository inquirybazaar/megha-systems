"use client";

import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { MdCall } from "react-icons/md";
import { usePathname } from "next/navigation";

const BUTTONS = [
  {
    label: "WhatsApp Us",
    href: "https://wa.me/919873735713",
    icon: FaWhatsapp,
    bg: "#25d366", // bronze
    iconBg: "rgba(255,255,255,0.16)",
    target: "_blank",
  },
  {
    label: "+91 9873735716",
    href: "tel:+919873735716",
    icon: MdCall,
    bg: "var(--primary)", // navy
    iconBg: "var(--secondary)",
  },
  {
    label: "+91 9873735713",
    href: "tel:+919873735713",
    icon: MdCall,
    bg: "var(--primary)",
    iconBg: "var(--secondary)",
  },
];

const StickyContactButtons = () => {
  const pathname = usePathname();

  // Hide on admin pages (same as Navbar / Footer)
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9990] flex flex-col items-end gap-3">
      {BUTTONS.map((button) => {
        const Icon = button.icon;

        return (
          <motion.a
            key={button.href}
            href={button.href}
            target={button.target}
            rel={button.target ? "noopener noreferrer" : undefined}
            aria-label={button.label}
            initial="rest"
            animate="rest"
            whileHover="hover"
            whileTap={{ scale: 0.96 }}
            variants={{
              rest: { width: 52 },
              hover: { width: 190 },
            }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            style={{ backgroundColor: button.bg }}
            className="relative flex h-[52px] items-center overflow-hidden rounded-full border border-[var(--secondary)]/40 text-white shadow-[0_12px_30px_rgba(8,43,80,0.35)]"
          >
            {/* Icon */}
            <motion.span
              variants={{
                rest: { scale: 1, rotate: 0 },
                hover: { scale: 1.06, rotate: 8 },
              }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              style={{ backgroundColor: button.iconBg }}
              className="absolute left-[5px] top-[5px] z-20 flex h-10 w-10 items-center justify-center rounded-full"
            >
              <Icon className="h-[22px] w-[22px]" />
            </motion.span>

            {/* Label */}
            <motion.span
              variants={{
                rest: { opacity: 0, x: -10 },
                hover: { opacity: 1, x: 0 },
              }}
              transition={{
                opacity: { duration: 0.2, delay: 0.08 },
                x: { duration: 0.2, delay: 0.05 },
              }}
              className="relative z-10 ml-[56px] whitespace-nowrap pr-5 text-[14px] font-semibold tracking-[-0.01em]"
            >
              {button.label}
            </motion.span>

            {/* Shine */}
            <motion.span
              variants={{
                rest: { left: "-100%" },
                hover: { left: "120%" },
              }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="pointer-events-none absolute top-0 z-30 h-full w-10 -skew-x-[20deg] bg-white/20"
            />
          </motion.a>
        );
      })}
    </div>
  );
};

export default StickyContactButtons;
