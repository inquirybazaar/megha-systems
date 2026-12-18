"use client";

import { useState, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { usePathname } from "next/navigation";

import {
  FileText,
  Download,
  X,
  User,
  Phone,
  Loader2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

/**
 * Catalog download button + lead form popup.
 *
 * - Default: floating pill fixed at the bottom-left of every page.
 * - `inline`: full-width button for use inside a section/card.
 */
export default function CatalogDownload({ inline = false }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formId = useId();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  // Prevent background scrolling + close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loading) setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading]);

  const openModal = () => {
    setError("");
    setIsOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    if (formData.name.trim().length < 2) {
      setError("Please enter your valid name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);

      const websiteUrl = window.location.hostname + window.location.pathname;

      const data = {
        platform: websiteUrl || "Megha System Catalog Download",
        supplierToken: "6a9fb2bdd936bdc2bb1d6df7",
        platformEmail: "contact@meghasystems.com",
        name: formData.name.trim(),
        email: "NA",
        company: "NA",
        phone: formData.phone,
        product: "NA",
        place: "NA",
        message: "Customer requested to download the catalog.",
      };

      await axios.post("https://brandbnalo.com/api/form/add", data);

      // Download catalog after successful submission
      const link = document.createElement("a");
      link.href = "/catalog.pdf";
      link.download = "Megha-Systems-Catalog.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();

      setFormData({ name: "", phone: "" });
      setIsOpen(false);
    } catch (err) {
      console.error(
        "Catalog submission error:",
        err.response?.data || err.message
      );
      setError("Unable to submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Hide the floating button on admin pages (same as Navbar / Footer)
  if (!inline && pathname?.startsWith("/admin")) return null;

  return (
    <>
      {inline ? (
        /* Inline button */
        <button
          type="button"
          onClick={openModal}
          className="group mt-3 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[var(--secondary)] md:text-base"
        >
          <span>Download Catalog</span>
          <FileText
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
      ) : (
        /* Floating button — bottom left on every page */
        <button
          type="button"
          onClick={openModal}
          aria-label="Download catalog"
          className="group fixed bottom-5 left-5 z-[9990] flex items-center gap-3 rounded-full border border-[var(--secondary)]/40 bg-[var(--primary)] py-2 pl-2 pr-2 text-white shadow-[0_12px_30px_rgba(8,43,80,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(8,43,80,0.45)] sm:pr-5"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] transition-colors duration-300 group-hover:bg-white group-hover:text-[var(--primary)]">
            <span className="absolute inset-0 animate-ping rounded-full bg-[var(--secondary)]/40" />
            <Download size={18} className="relative" />
          </span>

          <span className="hidden flex-col items-start leading-tight sm:flex">
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--secondary)]">
              Free PDF
            </span>
            <span className="text-[14px] font-semibold">Download Catalog</span>
          </span>
        </button>
      )}

      {/* Catalog Download Modal */}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-[rgba(8,43,80,0.80)]/50 p-3 backdrop-blur-md"
            onClick={() => !loading && setIsOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${formId}-title`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-[var(--surface)] shadow-2xl animate-in fade-in zoom-in-95 duration-300"
            >
              {/* Header */}
              <div className="relative overflow-hidden bg-[var(--primary)] p-5 pt-7 text-white">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[var(--secondary)]/25" />
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-[var(--secondary)]/20" />

                <button
                  type="button"
                  aria-label="Close popup"
                  disabled={loading}
                  onClick={() => setIsOpen(false)}
                  className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:bg-[var(--secondary)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={18} />
                </button>

                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--secondary)] shadow-lg">
                  <FileText size={22} />
                </div>

                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--secondary)]">
                  Megha Systems
                </p>

                <h2
                  id={`${formId}-title`}
                  className="text-2xl font-semibold leading-tight tracking-[-0.025em]"
                >
                  Download Our Catalog
                </h2>

                <p className="mt-2 text-sm leading-5 text-white/70">
                  Enter your details to explore our complete product range and
                  solutions.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className="mb-0.5 block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    Full Name
                    <span className="ml-1 text-[var(--secondary)]">*</span>
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--secondary)]"
                    />
                    <input
                      id={`${formId}-name`}
                      type="text"
                      name="name"
                      autoComplete="name"
                      autoFocus
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      disabled={loading}
                      required
                      className="h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--background)] pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--secondary)] focus:bg-white focus:ring-2 focus:ring-[var(--secondary)]/15 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor={`${formId}-phone`}
                    className="mb-0.5 block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    Phone Number
                    <span className="ml-1 text-[var(--secondary)]">*</span>
                  </label>

                  <div className="flex h-10 items-center overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--background)] transition-all focus-within:border-[var(--secondary)] focus-within:bg-white focus-within:ring-2 focus-within:ring-[var(--secondary)]/15">
                    <div className="flex h-full items-center gap-2 border-r border-[var(--border-color)] px-4 text-[var(--primary)]">
                      <Phone size={16} className="text-[var(--secondary)]" />
                      <span className="text-sm font-semibold">+91</span>
                    </div>

                    <input
                      id={`${formId}-phone`}
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter mobile number"
                      maxLength={10}
                      disabled={loading}
                      required
                      className="h-full min-w-0 w-full bg-transparent px-3 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/70 disabled:opacity-60"
                    />
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600"
                  >
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-between gap-3 rounded-full bg-[var(--secondary)] py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-lg shadow-[var(--secondary)]/25 transition-all duration-300 hover:bg-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex items-center gap-2">
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Please Wait...
                      </>
                    ) : (
                      <>
                        <Download size={18} />
                        Submit &amp; Download
                      </>
                    )}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--secondary)] transition-all duration-300 group-hover:text-[var(--primary)]">
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </button>

                <div className="flex items-center justify-center gap-2 text-center text-xs text-[var(--text-secondary)]">
                  <ShieldCheck
                    size={15}
                    className="shrink-0 text-[var(--secondary)]"
                  />
                  <span>Your details are safe with us. No spam, ever.</span>
                </div>
              </form>

              <div className="h-1.5 bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--accent)]" />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
