
"use client";

import Link from "next/link";
import { useState } from "react";
import {
    ShieldCheck,
    LockKeyhole,
    Eye,
    Database,
    Cookie,
    UserCheck,
    Mail,
    ChevronRight,
    Menu,
    X,
} from "lucide-react";

const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "information", title: "Information We Collect" },
    { id: "usage", title: "How We Use Your Information" },
    { id: "sharing", title: "Information Sharing" },
    { id: "security", title: "Data Security" },
    { id: "cookies", title: "Cookies & Tracking" },
    { id: "rights", title: "Your Privacy Rights" },
    { id: "third-party", title: "Third-Party Links" },
    { id: "changes", title: "Policy Updates" },
    { id: "contact", title: "Contact Us" },
];

const policySections = [
    {
        id: "introduction",
        title: "Introduction",
        icon: ShieldCheck,
        content: (
            <>
                <p>
                    Welcome to Megha Systems. We respect your privacy and are
                    committed to protecting the personal information you share
                    with us through our website, enquiry forms, and other
                    communication channels.
                </p>
                <p>
                    This Privacy Policy explains what information we may
                    collect, how we use it, and the choices available to you
                    when you visit our website or contact us.
                </p>
            </>
        ),
    },
    {
        id: "information",
        title: "Information We Collect",
        icon: Database,
        content: (
            <>
                <p>We may collect the following information when you interact with our website:</p>
                <ul>
                    <li><strong>Personal details:</strong> Name, email address, phone number, and company name.</li>
                    <li><strong>Enquiry information:</strong> Product requirements, project details, messages, and other information you submit through our forms.</li>
                    <li><strong>Technical information:</strong> Browser type, device information, IP address, and website usage data.</li>
                    <li><strong>Communication records:</strong> Information you provide when contacting us by email, phone, or other channels.</li>
                </ul>
                <p>
                    We only request information that is reasonably necessary
                    to respond to your enquiries and provide our services.
                </p>
            </>
        ),
    },
    {
        id: "usage",
        title: "How We Use Your Information",
        icon: Eye,
        content: (
            <>
                <p>Information collected may be used to:</p>
                <ul>
                    <li>Respond to your enquiries and requests.</li>
                    <li>Provide information about our products and services.</li>
                    <li>Prepare quotations and discuss project requirements.</li>
                    <li>Improve our website, services, and customer experience.</li>
                    <li>Communicate important updates related to your enquiry.</li>
                    <li>Maintain website security and prevent misuse.</li>
                    <li>Meet applicable legal and regulatory requirements.</li>
                </ul>
            </>
        ),
    },
    {
        id: "sharing",
        title: "Information Sharing",
        icon: UserCheck,
        content: (
            <>
                <p>
                    We do not sell or rent your personal information to third
                    parties. We may share information only when reasonably
                    necessary:
                </p>
                <ul>
                    <li>With service providers who help us operate our website or business.</li>
                    <li>When required by applicable law, regulation, or legal process.</li>
                    <li>To protect our rights, property, users, or business operations.</li>
                    <li>With your consent or at your direction.</li>
                </ul>
            </>
        ),
    },
    {
        id: "security",
        title: "Data Security",
        icon: LockKeyhole,
        content: (
            <>
                <p>
                    We take reasonable technical and organizational measures
                    to protect the information submitted to us against
                    unauthorized access, misuse, alteration, or disclosure.
                </p>
                <p>
                    However, no method of transmission or electronic storage
                    can be guaranteed to be completely secure. We cannot
                    guarantee absolute security of information transmitted
                    over the internet.
                </p>
            </>
        ),
    },
    {
        id: "cookies",
        title: "Cookies & Tracking",
        icon: Cookie,
        content: (
            <>
                <p>
                    Our website may use cookies and similar technologies to
                    improve website functionality, understand visitor
                    activity, and enhance your browsing experience.
                </p>
                <p>
                    You can manage or disable cookies through your browser
                    settings. Some website features may not function properly
                    if cookies are disabled.
                </p>
            </>
        ),
    },
    {
        id: "rights",
        title: "Your Privacy Rights",
        icon: UserCheck,
        content: (
            <>
                <p>
                    Depending on applicable law, you may have the right to
                    request access to, correction of, or deletion of your
                    personal information.
                </p>
                <p>
                    You may also contact us if you want to withdraw consent
                    for certain communications or have concerns about how
                    your information is handled. We will review and respond
                    to requests in accordance with applicable requirements.
                </p>
            </>
        ),
    },
    {
        id: "third-party",
        title: "Third-Party Links",
        icon: Eye,
        content: (
            <p>
                Our website may contain links to third-party websites or
                services. These websites operate independently and have
                their own privacy policies. We are not responsible for
                their content, security, or privacy practices.
            </p>
        ),
    },
    {
        id: "changes",
        title: "Policy Updates",
        icon: ShieldCheck,
        content: (
            <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our business practices, website features, or
                applicable legal requirements. Any updates will be published
                on this page with a revised effective date.
            </p>
        ),
    },
    {
        id: "contact",
        title: "Contact Us",
        icon: Mail,
        content: (
            <>
                <p>
                    If you have questions, concerns, or requests regarding
                    this Privacy Policy or the handling of your personal
                    information, please contact Megha Systems.
                </p>
                <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-5 sm:p-6">
                    <h4 className="text-lg font-bold text-[var(--primary)]">
                        Megha Systems
                    </h4>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        For privacy-related enquiries, please reach out to
                        us through our contact page.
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

export default function PrivacyPolicyPage() {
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

            {/* Hero */}
            <section className="relative overflow-hidden bg-[var(--primary)] px-5 py-20 text-white sm:py-12 lg:py-15">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                        <ShieldCheck size={17} />
                        Your Privacy Matters
                    </div>

                    <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Privacy <span className="text-[var(--secondary)]">Policy</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                        Your trust is important to us. Learn how Megha Systems
                        collects, uses, and protects your personal information.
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
                                Your Trust, Our Priority
                            </h4>
                            <p className="mt-2 text-sm leading-6 text-white/70">
                                We are committed to handling your information
                                responsibly and transparently.
                            </p>
                        </div>
                    </aside>

                    {/* Policy Sections */}
                    <div className="min-w-0 space-y-6">
                        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
                            <h2 className="text-2xl font-bold text-[var(--primary)]">
                                Our Commitment to Your Privacy
                            </h2>
                            <p className="mt-4 leading-8 text-[var(--text-secondary)]">
                                At Megha Systems, we believe that privacy and
                                transparency are essential to building lasting
                                relationships. This policy describes our general
                                approach to handling information shared with us.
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

                        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-6 text-center sm:p-8">
                            <h3 className="text-xl font-bold text-[var(--primary)]">
                                Have Questions About Your Privacy?
                            </h3>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                                We are happy to help clarify how your information
                                is handled. Get in touch with our team.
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
