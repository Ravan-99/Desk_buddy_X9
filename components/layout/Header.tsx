"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Set scrolled state for background effects
            setScrolled(currentScrollY > 20);

            // Hide on scroll down, show on scroll up
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    const navLinks = [
        { href: "/", label: "Home" },
        {
            label: "Project",
            children: [
                { href: "/methodology", label: "Methodology" },
                { href: "/survey", label: "Survey Data" },
                { href: "/results", label: "Results" },
                { href: "/future", label: "Future Work" },
                { href: "/components-list", label: "Components List" },
                { href: "/weekly-updates", label: "Weekly Updates" },
            ]
        },
        {
            label: "Literature Review",
            children: [
                { href: "/literature/member1", label: "Prince Chowdhury" },
                { href: "/literature/member2", label: "Hasanul Banna Arafat" },
                { href: "/literature/member3", label: "Tanjina Akter Limo" },
                { href: "/literature/member4", label: "Aisha Haque" },
                { href: "/literature/member5", label: "Wahiduzzaman Epon" },
                { href: "/references", label: "References" },
            ]
        },
        { href: "/prototype", label: "Prototype" },
        { href: "/people", label: "Team" },
    ];

    const toggleDropdown = (label: string) => {
        setActiveDropdown(activeDropdown === label ? null : label);
    };

    interface NavItem {
        href?: string;
        label: string;
        children?: { href: string; label: string }[];
    }

    const isLinkActive = (item: NavItem) => {
        if (item.href === pathname) return true;
        if (item.children) {
            return item.children.some((child) => pathname === child.href);
        }
        return false;
    };

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled ? 'py-1' : 'py-0'} ${isVisible || mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
                <nav className="max-w-[1500px] mx-auto flex items-center justify-between">
                    {/* Logo Section - Left with unique shape */}
                    <div className="flex-shrink-0">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="bg-white dark:bg-slate-950 px-6 py-4 rounded-br-[40px] shadow-2xl flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center shrink-0 rotate-12 group-hover:rotate-0 transition-all duration-500 shadow-lg">
                                <span className="text-white dark:text-black font-black text-xl">R</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-blue-600 dark:text-cyan-500 font-black leading-none mb-1">Project</span>
                                <span className="text-3xl font-black text-black dark:text-white tracking-tighter leading-none">RoBox</span>
                            </div>
                        </Link>
                    </div>

                    {/* Floating Nav - No Pill Container */}
                    <div className="hidden lg:flex items-center ml-auto pr-12 xl:pr-32">
                        <div className="flex items-center gap-2">
                            {navLinks.map((link) => (
                                <div key={link.label} className="relative group px-1">
                                    {link.children ? (
                                        <div className="relative">
                                            <button
                                                className={`px-4 py-2 text-sm font-bold transition-all duration-300 flex items-center gap-2 relative rounded-lg hover:bg-white/10 dark:hover:bg-black/20 ${isLinkActive(link) ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
                                            >
                                                {link.label}
                                                <svg className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>

                                            {/* Dropdown */}
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-48 bg-slate-900/80 dark:bg-black/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 py-3 overflow-hidden mt-2">
                                                {link.children.map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        className={`block px-5 py-2.5 text-[12px] font-semibold transition-colors ${pathname === child.href ? 'text-cyan-400 bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            href={link.href!}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`px-4 py-2 text-sm font-bold transition-all duration-300 relative rounded-lg hover:bg-white/10 dark:hover:bg-black/20 ${pathname === link.href ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="flex lg:hidden pr-6">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-3 bg-white/10 dark:bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 text-white"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Sidebar/Menu - Located outside of header to ensure it's not clipped by header transitions */}
            {mobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-[100] bg-black/40 transition-opacity duration-300"
                    style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
                >
                    <div className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-slate-950/80 backdrop-blur-3xl p-8 shadow-2xl border-l border-white/10 text-white flex flex-col overflow-y-auto">
                        <div className="flex justify-between items-center mb-10 shrink-0">
                            <span className="font-black text-3xl tracking-tighter">RoBox</span>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-3 bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-4 flex-grow">
                            {navLinks.map((link) => (
                                <div key={link.label} className="border-b border-white/5 pb-2">
                                    {link.children ? (
                                        <>
                                            <button
                                                onClick={() => toggleDropdown(link.label)}
                                                className="w-full flex justify-between items-center py-3 text-xl font-bold text-gray-100 hover:text-cyan-400 transition-colors"
                                            >
                                                {link.label}
                                                <svg className={`w-5 h-5 transition-transform duration-300 ${activeDropdown === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                            {activeDropdown === link.label && (
                                                <div className="pl-4 mt-2 mb-4 space-y-3 bg-white/5 rounded-xl p-4">
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            onClick={() => setMobileMenuOpen(false)}
                                                            className={`block py-2 text-lg transition-colors ${pathname === child.href ? 'text-cyan-400 font-bold' : 'text-gray-400 hover:text-white'}`}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link
                                            href={link.href!}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`block py-3 text-xl font-bold transition-colors ${pathname === link.href ? 'text-cyan-400' : 'text-gray-100 hover:text-white'}`}
                                        >
                                            {link.label}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
