
"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
    FaPhoneAlt,
    FaWhatsapp,
    FaTimes,
    FaLinkedin,
    FaInstagram,
    FaFacebook,
    FaArrowRight,
    FaEnvelope,
} from "react-icons/fa";
import axios from "axios";
const SOCIAL_LINKS = [
    {
        icon: FaLinkedin,
        label: "LinkedIn",
        href: "https://in.linkedin.com/company/meghasystems",
    },
    {
        icon: FaInstagram,
        label: "Instagram",
        href: "https://www.instagram.com/megha_systems_restroomcubicles",
    },
    {
        icon: FaFacebook,
        label: "Facebook",
        href: "https://www.facebook.com/meghasystems/",
    },
];

export default function Popup({ isOpen, onClose }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
    });
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus("Sending...");

        try {
            const webisteUrl =
                window.location.hostname + window.location.pathname;

            const formData = {
                platform: webisteUrl,
                platformEmail: "contact@meghasystems.com",
                supplierToken: "6a9fb2bdd936bdc2bb1d6df7",
                name: form.name,
                phone: form.phone,
                email: form.email,
                place: "N/A",
                product: "N/A",
                message: `Company: ${form.company || "N/A"}

Message: ${form.message}`,
            };

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData
            );

            if (data?.success) {
                setStatus("✅ Enquiry sent successfully!");
                setLoading(false);

                const whatsappText = `Hi, I am ${form.name}.

Email: ${form.email}
Phone: ${form.phone}
Company: ${form.company || "N/A"}

Message: ${form.message}`;

                const waUrl = `https://wa.me/919873735716?text=${encodeURIComponent(
                    whatsappText
                )}`;

                setTimeout(() => {
                    window.open(waUrl, "_blank");
                }, 1000);

                setForm({
                    name: "",
                    email: "",
                    phone: "",
                    company: "",
                    message: "",
                });

                setTimeout(() => {
                    onClose();
                    setStatus("");
                }, 3000);
            } else {
                setStatus("❌ Failed to send. Please try again.");
                setLoading(false);
            }
        } catch (error) {
            console.error("Enquiry submission error:", error);
            setStatus("❌ Server error. Try again later.");
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-[rgba(8,43,80,0.80)] p-3 backdrop-blur-md sm:p-5"
            onClick={onClose}
        >
            <div
                className="relative grid max-h-[94vh] w-full max-w-[1000px] grid-cols-1 overflow-y-auto rounded-2xl bg-[var(--surface)] shadow-2xl md:grid-cols-[0.9fr_1.1fr] animate-in fade-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                {/* CLOSE BUTTON */}
                <button
                    onClick={onClose}
                    aria-label="Close popup"
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-white"
                >
                    <FaTimes />
                </button>

                {/* LEFT CONTENT */}
                <div className="sm:flex hidden flex-col justify-start gap-8 bg-[var(--primary)] p-7 text-[var(--text-light)] sm:p-8">

                    <div>
                        {/* LOGO */}
                        <div className="mb-5 inline-flex rounded-lg bg-white p-3">
                            <Image
                            unoptimized 
                                src="/logo.webp"
                                alt="Megha Systems"
                                width={180}
                                height={65}
                                className="h-auto w-[250px] object-contain"
                            />
                        </div>

                        <h2 className="text-4xl font-extrabold leading-tight sm:text-[43px]">
                            Let's Build
                            <br />
                            Something{" "}
                            <span className="text-[var(--secondary)]">
                                Great.
                            </span>
                        </h2>
                    </div>

                    {/* CONTACT DETAILS */}
                    <div className="flex flex-col gap-5">

                        <a
                            href="tel:+919873735713"
                            className="group flex items-center gap-4"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[var(--secondary)] transition group-hover:bg-[var(--secondary)] group-hover:text-white">
                                <FaPhoneAlt />
                            </span>

                            <div>
                                <span className="block text-xs text-white/60">
                                    Call Us
                                </span>
                                <strong className="text-sm font-semibold">
                                    +91 98737 35713
                                </strong>
                            </div>
                        </a>

                        <a
                            href="https://wa.me/919873735716"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[var(--secondary)] transition group-hover:bg-[var(--secondary)] group-hover:text-white">
                                <FaWhatsapp />
                            </span>

                            <div>
                                <span className="block text-xs text-white/60">
                                    WhatsApp Us
                                </span>
                                <strong className="text-sm font-semibold">
                                    +91 98737 35716
                                </strong>
                            </div>
                        </a>

                        <a
                            href="mailto:info@meghasystems.com"
                            className="group flex items-center gap-4"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[var(--secondary)] transition group-hover:bg-[var(--secondary)] group-hover:text-white">
                                <FaEnvelope />
                            </span>

                            <div>
                                <span className="block text-xs text-white/60">
                                    Email Us
                                </span>
                                <strong className="text-sm font-semibold">
                                    Get in touch with us
                                </strong>
                            </div>
                        </a>
                    </div>

                    {/* SOCIAL LINKS */}
                    <div className="border-t border-white/15 pt-5">
                        <p className="mb-4 text-[10px] font-bold tracking-[2px] text-white/60">
                            FOLLOW US
                        </p>

                        <div className="flex gap-3">
                            {SOCIAL_LINKS.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--secondary)] hover:bg-[var(--secondary)]"
                                    >
                                        <Icon size={14} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* RIGHT FORM */}
                <div className="bg-[var(--background)] px-6 py-9 sm:px-10 sm:py-8">

                    <span className="text-[11px] font-extrabold tracking-[2px] text-[var(--secondary)]">
                        GET IN TOUCH
                    </span>

                    <h3 className="text-2xl font-extrabold text-[var(--primary)] sm:text-3xl">
                        Send Us An Enquiry
                    </h3>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 flex flex-col gap-5"
                    >
                        {/* NAME + PHONE */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-xs font-bold text-[var(--text-primary)]">
                                    Full Name *
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--secondary)]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-bold text-[var(--text-primary)]">
                                    Phone Number *
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={form.phone}
                                       maxLength={10}
                    mminLength={10}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--secondary)]"
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="mb-2 block text-xs font-bold text-[var(--text-primary)]">
                                Email Address *
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--secondary)]"
                            />
                        </div>

                        {/* COMPANY */}
                        <div>
                            <label className="mb-2 block text-xs font-bold text-[var(--text-primary)]">
                                Company Name
                            </label>

                            <input
                                type="text"
                                name="company"
                                placeholder="Enter company name"
                                value={form.company}
                                onChange={handleChange}
                                className="w-full rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--secondary)]"
                            />
                        </div>

                        {/* MESSAGE */}
                        <div>
                            <label className="mb-2 block text-xs font-bold text-[var(--text-primary)]">
                                Your Message *
                            </label>

                            <textarea
                                name="message"
                                rows={4}
                                placeholder="Tell us about your requirements..."
                                value={form.message}
                                onChange={handleChange}
                                required
                                className="w-full resize-none rounded-md border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--secondary)]"
                            />
                        </div>

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="group flex w-full items-center justify-center gap-3 rounded-md bg-[var(--primary)] px-5 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--secondary)] disabled:opacity-60"
                        >
                            {loading ? "Please Wait..." : "Submit Enquiry"}

                            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                        </button>

                        {status && (
                            <p className={`text-center text-sm font-semibold ${status.includes("successfully")
                                ? "text-green-600"
                                : status.includes("Failed") || status.includes("error")
                                    ? "text-red-500"
                                    : "text-[var(--primary)]"
                                }`}>
                                {status}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
