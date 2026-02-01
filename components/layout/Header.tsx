"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/", label: "Landing" },
    { href: "/home", label: "Overview" },
    { href: "/literature", label: "Literature" },
    { href: "/methodology", label: "Methodology" },
    { href: "/survey", label: "Survey & Data" },
    { href: "/results", label: "Results" },
    { href: "/progress", label: "Progress" },
    { href: "/people", label: "Team" },
    { href: "/future", label: "Future Work" },
    { href: "/references", label: "References" },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();

    const navLinks = [
        { href: "/", label: "Home" },
        {
            label: "Overview",
            children: [
                { href: "/home", label: "Project Overview" },
                { href: "/methodology", label: "Methodology" },
                { href: "/survey", label: "Survey & Data" },
                { href: "/results", label: "Results" },
                { href: "/future", label: "Future Work" },
            ]
        },
        {
            label: "Literature Review",
            children: [
                { href: "/literature/member1", label: "Member 1" },
                { href: "/literature/member2", label: "Member 2" },
                { href: "/literature/member3", label: "Member 3" },
                { href: "/literature/member4", label: "Member 4" },
                { href: "/references", label: "References" },
            ]
        },
        { href: "/prototype", label: "Prototype" },
        { href: "/people", label: "Team" },
    ];

    const socialLinks = [
        { href: "https://youtube.com", label: "YouTube", icon: "▶" },
        { href: "https://instagram.com", label: "Instagram", icon: "📷" },
        { href: "https://x.com", label: "X", icon: "𝕏" },
        { href: "https://facebook.com", label: "Facebook", icon: "f" },
    ];

    const toggleDropdown = (label: string) => {
        if (activeDropdown === label) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(label);
        }
    };

    return (
        <header className="sticky top-0 z-50 glass shadow-md">
            <nav className="container-custom">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">R</span>
                        </div>
                        <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:block">
                            Robotics Project
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <div key={link.label} className="relative group">
                                {link.children ? (
                                    <button
                                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${(pathname.startsWith("/literature") && link.label === "Literature Review") ||
                                                (pathname !== "/" && !pathname.startsWith("/literature") && !pathname.startsWith("/prototype") && !pathname.startsWith("/people") && link.label === "Overview")
                                                ? "bg-blue-900 text-white"
                                                : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-700"
                                            }`}
                                    >
                                        {link.label}
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                ) : (
                                    <Link
                                        href={link.href!}
                                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === link.href
                                                ? "bg-blue-900 text-white"
                                                : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-700"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                )}

                                {/* Desktop Dropdown */}
                                {link.children && (
                                    <div className="absolute left-0 mt-0 w-48 rounded-md shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                                        <div className="py-1" role="menu">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.href}
                                                    href={child.href}
                                                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700"
                                                >
                                                    {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Social Icons (Desktop) */}
                    <div className="hidden lg:flex items-center space-x-3 ml-4 border-l pl-4 border-gray-300 dark:border-gray-700">
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-cyan-400 transition-colors"
                                aria-label={link.label}
                            >
                                <span className="text-lg font-bold">{link.icon}</span>
                            </a>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700"
                        aria-label="Toggle mobile menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {mobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-200 dark:border-slate-700">
                        {navLinks.map((link) => (
                            <div key={link.label}>
                                {link.children ? (
                                    <>
                                        <button
                                            onClick={() => toggleDropdown(link.label)}
                                            className="w-full flex justify-between items-center px-4 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-md"
                                        >
                                            {link.label}
                                            <svg className={`w-4 h-4 transform transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        {activeDropdown === link.label && (
                                            <div className="pl-6 space-y-1">
                                                {link.children.map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className={`block px-4 py-2 text-sm font-medium rounded-md ${pathname === child.href
                                                                ? "bg-blue-900 text-white"
                                                                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
                                                            }`}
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
                                        className={`block px-4 py-2 text-base font-medium rounded-md ${pathname === link.href
                                                ? "bg-blue-900 text-white"
                                                : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-700"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                        {/* Mobile Social Links */}
                        <div className="flex items-center space-x-6 px-4 py-4 mt-2 border-t border-gray-100 dark:border-slate-800">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-cyan-400"
                                >
                                    <span className="text-xl">{link.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
