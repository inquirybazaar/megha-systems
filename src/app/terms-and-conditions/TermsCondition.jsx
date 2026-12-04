
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    FileText,
    ShieldCheck,
    ShoppingBag,
    ClipboardList,
    CreditCard,
    Truck,
    AlertCircle,
    Copyright,
    RefreshCw,
    Scale,
    Mail,
    ChevronRight,
    Menu,
    X,
} from "lucide-react";

const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "acceptance", title: "Acceptance of Terms" },
    { id: "services", title: "Our Products & Services" },
    { id: "enquiries", title: "Enquiries & Quotations" },
    { id: "orders", title: "Orders & Payments" },
    { id: "delivery", title: "Delivery & Installation" },
    { id: "responsibilities", title: "User Responsibilities" },
    { id: "intellectual", title: "Intellectual Property" },
    { id: "liability", title: "Limitation of Liability" },
    { id: "changes", title: "Changes to Terms" },
    { id: "contact", title: "Contact Us" },
];

const policySections = [
    {
        id: "introduction",
        title: "Introduction",
        icon: FileText,
        content: (
            <>
                <p>
                    Welcome to Megha Systems. These Terms & Conditions govern
                    your access to and use of our website, products, services,
                    and communication channels.
                </p>
                <p>
                    By visiting our website, submitting an enquiry, or using
                    our services, you acknowledge that you have read and
                    understood these terms.
                </p>
            </>
        ),
    },
    {
        id: "acceptance",
        title: "Acceptance of Terms",
        icon: ShieldCheck,
        content: (
            <>
                <p>
                    By accessing or using this website, you agree to comply
                    with these Terms & Conditions and all applicable laws
                    and regulations.
                </p>
                <ul>
                    <li>You must use this website for lawful purposes.</li>
                    <li>You agree to provide accurate information when submitting enquiries.</li>
                    <li>You must not misuse, damage, or interfere with our website.</li>
                    <li>If you disagree with these terms, please discontinue using our website.</li>
                </ul>
            </>
        ),
    },
    {
        id: "services",
        title: "Our Products & Services",
        icon: ShoppingBag,
        content: (
            <>
                <p>
                    Megha Systems provides products and solutions related
                    to toilet cubicles, washroom partitions, and associated
                    accessories.
                </p>
                <p>
                    Product descriptions, images, specifications, materials,
                    finishes, and other details displayed on our website are
                    provided for general informational purposes.
                </p>
                <ul>
                    <li>Actual product appearance may vary depending on materials and finishes.</li>
                    <li>Product specifications may change as part of ongoing improvements.</li>
                    <li>Availability of products and customization options is subject to confirmation.</li>
                    <li>Final specifications will be confirmed during the quotation or order process.</li>
                </ul>
            </>
        ),
    },
    {
        id: "enquiries",
        title: "Enquiries & Quotations",
        icon: ClipboardList,
        content: (
            <>
                <p>
                    Customers may contact us through our website, enquiry
                    forms, email, or telephone to request product information
                    and quotations.
                </p>
                <ul>
                    <li>All information submitted must be accurate and complete.</li>
                    <li>Quotations are based on the requirements and specifications shared by the customer.</li>
                    <li>Pricing and quotations may be subject to revision if project requirements change.</li>
                    <li>A submitted enquiry does not automatically constitute a confirmed order.</li>
                </ul>
            </>
        ),
    },
    {
        id: "orders",
        title: "Orders & Payments",
        icon: CreditCard,
        content: (
            <>
                <p>
                    Orders for our products and services are subject to
                    confirmation by Megha Systems.
                </p>
                <ul>
                    <li>Product pricing and payment terms will be communicated before order confirmation.</li>
                    <li>Any applicable taxes, transportation, and additional charges will be specified in the quotation.</li>
                    <li>Customers must follow the agreed payment schedule.</li>
                    <li>Changes or cancellations to confirmed orders are subject to mutual agreement and applicable order terms.</li>
                </ul>
                <p>
                    The final commercial terms agreed upon between Megha
                    Systems and the customer will take precedence for
                    individual orders.
                </p>
            </>
        ),
    },
    {
        id: "delivery",
        title: "Delivery & Installation",
        icon: Truck,
        content: (
            <>
                <p>
                    Delivery timelines and installation arrangements, where
                    applicable, will be communicated during the order
                    confirmation process.
                </p>
                <ul>
                    <li>Delivery schedules depend on product availability, order specifications, and project requirements.</li>
                    <li>Delivery dates may be affected by transportation, weather, or other circumstances beyond our reasonable control.</li>
                    <li>Installation services, if included, will be governed by the agreed project scope.</li>
                    <li>Customers are responsible for providing suitable site access and necessary arrangements where required.</li>
                </ul>
            </>
        ),
    },
    {
        id: "responsibilities",
        title: "User Responsibilities",
        icon: AlertCircle,
        content: (
            <>
                <p>
                    Users of our website agree not to:
                </p>
                <ul>
                    <li>Submit false, misleading, or unauthorized information.</li>
                    <li>Attempt to access restricted areas of our website or systems.</li>
                    <li>Use automated methods to collect website content without authorization.</li>
                    <li>Upload malicious code or perform activities that may affect website security.</li>
                    <li>Use our website for unlawful or fraudulent activities.</li>
                </ul>
                <p>
                    We reserve the right to restrict access where misuse or
                    unauthorized activity is identified.
                </p>
            </>
        ),
    },
    {
        id: "intellectual",
        title: "Intellectual Property",
        icon: Copyright,
        content: (
            <>
                <p>
                    All content available on this website, including text,
                    images, graphics, logos, designs, product descriptions,
                    and branding, is owned by or licensed to Megha Systems
                    unless otherwise stated.
                </p>
                <p>
                    You may not copy, reproduce, distribute, modify, publish,
                    or commercially use any website content without prior
                    written permission from the rightful owner.
                </p>
            </>
        ),
    },
    {
        id: "liability",
        title: "Limitation of Liability",
        icon: Scale,
        content: (
            <>
                <p>
                    We make reasonable efforts to keep the information on
                    our website accurate and updated. However, we do not
                    guarantee that all website content will always be
                    complete, accurate, or uninterrupted.
                </p>
                <ul>
                    <li>We are not responsible for temporary website unavailability or technical interruptions.</li>
                    <li>We are not liable for losses resulting from unauthorized use of our website.</li>
                    <li>We are not responsible for third-party websites or external services linked from our website.</li>
                </ul>
                <p>
                    Nothing in these terms excludes liability that cannot
                    legally be excluded under applicable law.
                </p>
            </>
        ),
    },
    {
        id: "changes",
        title: "Changes to Terms",
        icon: RefreshCw,
        content: (
            <>
                <p>
                    Megha Systems reserves the right to modify or update
                    these Terms & Conditions whenever necessary.
                </p>
                <p>
                    Updated terms will be published on this page along with
                    the revised update date. Continued use of our website
                    after changes are published indicates acceptance of
                    the updated terms, to the extent permitted by applicable law.
                </p>
            </>
        ),
    },
    {
        id: "contact",
        title: "Contact Us",
        icon: Mail,
        content: (
            <>
                <p>
                    If you have any questions or concerns regarding these
                    Terms & Conditions, please contact Megha Systems through
                    our website.
                </p>

                <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-5 sm:p-6">
                    <h4 className="text-lg font-bold text-[var(--primary)]">
                        Megha Systems
                    </h4>

                    <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        For general enquiries, product information, or
                        assistance regarding our terms, please reach out
                        to our team.
                    </p>

                    <Link
                        href="/contact-us"
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent)]"
                    >
                        Contact Us <ChevronRight size={17} />
                    </Link>
                </div>
            </>
        ),
    },
];

export default function TermsCondition() {
    const [activeSection, setActiveSection] = useState("introduction");
    const [menuOpen, setMenuOpen] = useState(false);

    const goToSection = (id) => {
        setActiveSection(id);
        setMenuOpen(false);

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[var(--primary)] px-5 py-20 text-white sm:py-12 lg:py-15">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                        <FileText size={17} />
                        Terms of Service
                    </div>

                    <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Terms & <span className="text-[var(--secondary)]">Conditions</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                        Please read our Terms & Conditions carefully to
                        understand the guidelines, responsibilities, and
                        conditions associated with using Megha Systems.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/70">
                        <span className="rounded-full bg-white/10 px-4 py-2">
                            Effective Date: December 2026
                        </span>
                        <span>•</span>
                        <span>Last Updated: December 2026</span>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="px-5 py-10 sm:py-15">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">

                    {/* Sidebar */}
                    <aside className="h-fit lg:sticky lg:top-25">
                        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <h3 className="font-bold text-[var(--primary)]">
                                    Contents
                                </h3>

                                <button
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    className="rounded-lg p-2 text-[var(--primary)] lg:hidden"
                                    aria-label="Toggle contents"
                                >
                                    {menuOpen ? <X size={19} /> : <Menu size={19} />}
                                </button>
                            </div>

                            <nav className={`${menuOpen ? "block" : "hidden"} space-y-1 lg:block`}>
                                {sections.map((section, index) => (
                                    <button
                                        key={section.id}
                                        onClick={() => goToSection(section.id)}
                                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${activeSection === section.id
                                                ? "bg-[var(--background)] font-semibold text-[var(--primary)]"
                                                : "text-[var(--text-secondary)] hover:bg-[var(--background)] hover:text-[var(--primary)]"
                                            }`}
                                    >
                                        <span className="text-xs font-semibold text-[var(--secondary)]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="mt-5 hidden rounded-2xl bg-[var(--primary)] p-6 text-white lg:block">
                            <ShieldCheck size={30} className="text-[var(--secondary)]" />

                            <h4 className="mt-4 text-lg font-bold">
                                Transparency & Trust
                            </h4>

                            <p className="mt-2 text-sm leading-6 text-white/70">
                                We believe in clear communication and
                                transparent business practices with every
                                customer.
                            </p>
                        </div>
                    </aside>

                    {/* Terms Sections */}
                    <div className="min-w-0 space-y-6">

                        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
                            <h2 className="text-2xl font-bold text-[var(--primary)]">
                                Welcome to Megha Systems
                            </h2>

                            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
                                These Terms & Conditions establish the
                                general guidelines for using our website
                                and engaging with our products and services.
                                Our aim is to maintain a professional,
                                transparent, and reliable relationship
                                with every customer.
                            </p>
                        </div>

                        {policySections.map((section, index) => {
                            const Icon = section.icon;

                            return (
                                <article
                                    key={section.id}
                                    id={section.id}
                                    onMouseEnter={() => setActiveSection(section.id)}
                                    className="scroll-mt-28 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
                                >
                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--secondary)]">
                                            <Icon size={23} />
                                        </div>

                                        <div>
                                            <span className="text-xs font-bold tracking-wider text-[var(--secondary)]">
                                                SECTION {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <h3 className="mt-1 text-xl font-bold text-[var(--primary)] sm:text-2xl">
                                                {section.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <div className="space-y-4 text-sm leading-8 text-[var(--text-secondary)] sm:text-base [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:left-1 [&_li]:before:top-3 [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-[var(--secondary)] [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)] [&_ul]:space-y-2">
                                        {section.content}
                                    </div>
                                </article>
                            );
                        })}

                        {/* Bottom CTA */}
                        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-6 text-center sm:p-8">
                            <h3 className="text-xl font-bold text-[var(--primary)]">
                                Have Questions About Our Terms?
                            </h3>

                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                                Our team is happy to help you understand
                                our terms, products, and services.
                                Feel free to get in touch with us.
                            </p>

                            <Link
                                href="/contact-us"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--secondary)] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent)]"
                            >
                                Get In Touch <ChevronRight size={17} />
                            </Link>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
