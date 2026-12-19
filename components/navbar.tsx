"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { type Variants } from "motion";
import { NavbarConfig } from "@/types/navbar";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { usePreBooking } from "@/components/pre-booking-context";

const NAVBAR_CONFIG: NavbarConfig = {
    logo: <Image src="/images/logo.png" alt="KavachX Logo" width={140} height={40} className="h-8 w-auto object-contain" />,
    cta: {
        one: { text: "Contact Us", href: "/contact", variant: "primary" },
        // two: { text: "Sign up", href: "#", variant: "secondary" },
    },
    menu: [
        {
            label: "Kairos",
            href: "/kairos"
        },
        {
            label: "Suraksha Kavach",
            href: "/suraksha-kavach"
        },
        {
            label: "Blogs",
            href: "/blogs"
        },
        {
            label: "Team",
            href: "/team"
        },
        {
            label: "Become a Vendor",
            href: "/vendor"
        },
        {
            label: "Achievements",
            href: "/achievements"
        },
        {
            label: "Resources",
            dropdown: [
                {
                    heading: "Policy",
                    links: [
                        { text: "Privacy Policy", href: "#" },
                        { text: "Delete Account", href: "/delete-account" },
                        // { text: "Help Center", href: "#" },
                    ],
                },
            ],
        },
        {
            label: "Investors",
            href: "/investors"
        },
    ],
};

/* =========================
   🔥 NAVBAR COMPONENT
======================== */

type AnimationDirection = "right-to-left" | "left-to-right";

export const Navbar: React.FC = () => {
    const pathname = usePathname();
    const { openPreBooking } = usePreBooking();
    const config = NAVBAR_CONFIG;

    if (pathname?.startsWith("/admin")) {
        return null;
    }

    const [activeMenuItemIndex, setActiveMenuItemIndex] = useState<number | null>(
        null
    );
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [animationDirection, setAnimationDirection] =
        useState<AnimationDirection>("right-to-left");

    const closeTimeoutRef = useRef<number | null>(null);
    const prevActiveMenuItemIndex = useRef<number | null>(null);

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileActiveDropdownIndex, setMobileActiveDropdownIndex] =
        useState<number | null>(null);

    const [isNavVisible, setIsNavVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Always keep visible if mobile menu or dropdown is open
            if (isMobileMenuOpen || isDropdownOpen) {
                setIsNavVisible(true);
                return;
            }

            // At top of page -> always show navbar
            if (currentScrollY <= 20) {
                setIsNavVisible(true);
                lastScrollY.current = currentScrollY;
                return;
            }

            // Scroll direction check:
            // If scrolling down by more than 5px -> hide navbar
            // If scrolling up by more than 5px -> show navbar
            const diff = currentScrollY - lastScrollY.current;
            if (Math.abs(diff) > 5) {
                if (diff > 0) {
                    setIsNavVisible(false);
                } else {
                    setIsNavVisible(true);
                }
                lastScrollY.current = currentScrollY;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isMobileMenuOpen, isDropdownOpen]);

    // Reset all menu states when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsDropdownOpen(false);
        setActiveMenuItemIndex(null);
        setMobileActiveDropdownIndex(null);
    }, [pathname]);

    useEffect(() => {
        if (
            activeMenuItemIndex !== null &&
            prevActiveMenuItemIndex.current !== null
        ) {
            setAnimationDirection(
                activeMenuItemIndex > prevActiveMenuItemIndex.current
                    ? "right-to-left"
                    : "left-to-right"
            );
        } else {
            setAnimationDirection("right-to-left");
        }
        prevActiveMenuItemIndex.current = activeMenuItemIndex;
    }, [activeMenuItemIndex]);

    const openDropdown = (index: number) => {
        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        setActiveMenuItemIndex(index);
        setIsDropdownOpen(true);
    };

    const closeDropdown = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setIsDropdownOpen(false);
        }, 100) as unknown as number;
    };

    const handleDropdownTransitionEnd = () => {
        if (!isDropdownOpen) {
            setActiveMenuItemIndex(null);
            prevActiveMenuItemIndex.current = null;
        }
    };

    const toggleMobileMenu = () => {
        const next = !isMobileMenuOpen;
        setIsMobileMenuOpen(next);
        if (!next) setMobileActiveDropdownIndex(null);
    };

    const toggleMobileDropdown = (index: number) => {
        setMobileActiveDropdownIndex(
            mobileActiveDropdownIndex === index ? null : index
        );
    };

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    }, [isMobileMenuOpen]);

    const isNavItemActive = (href?: string) => {
        if (!href || href === "#") return false;
        return pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));
    };

    const contentVariants: { [key in AnimationDirection]: Variants } = {
        "right-to-left": {
            initial: { opacity: 0, x: 100 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -100 },
        },
        "left-to-right": {
            initial: { opacity: 0, x: -100 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: 100 },
        },
    };

    const containerVariants: Variants = {
        closed: { opacity: 0, pointerEvents: "none" },
        open: { opacity: 1, pointerEvents: "auto" },
    };

    return (
        <motion.nav
            initial={{ y: 0 }}
            animate={{ y: isNavVisible ? "0%" : "-100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 w-full z-[100] font-syne bg-black/90 backdrop-blur-md border-b border-white/10 text-white"
        >
            <div className="flex items-center justify-between h-16 max-w-7xl  mx-auto px-4">
                {/* Logo */}
                <div className="relative max-w-32 h-full w-full flex justify-center items-center">
                    <Link href="/">
                        {config.logo}
                    </Link>
                </div>

                {/* Desktop Menu */}
                <ul
                    className="hidden xl:flex items-center gap-6 xl:gap-7 mx-4 xl:mx-8 shrink-0"
                    onMouseLeave={closeDropdown}
                >
                    {config.menu.map((item, index) => {
                        const isActive = isNavItemActive(item.href);
                        const showDropdownUnderline = activeMenuItemIndex === index && isDropdownOpen;
                        return (
                            <li
                                key={item.href || item.label}
                                className="relative"
                                onMouseEnter={() => item.dropdown && openDropdown(index)}
                            >
                                <Link
                                    href={item.href || "#"}
                                    aria-current={isActive ? "page" : undefined}
                                    className={cn(
                                        "relative inline-flex items-center text-sm transition whitespace-nowrap py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                                        isActive
                                            ? "text-white font-semibold"
                                            : "text-white/75 hover:text-white"
                                    )}
                                >
                                    {item.label}
                                </Link>

                                {isActive && !showDropdownUnderline && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute -bottom-[3px] left-0 right-0 h-[1.5px] rounded-full bg-white"
                                    />
                                )}

                                {showDropdownUnderline && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute bottom-[-6px] left-0 right-0 h-[1px] bg-white/80"
                                    />
                                )}
                            </li>
                        );
                    })}
                </ul>

                {/* CTA */}
                <div className="hidden xl:flex items-center gap-4 shrink-0">
                    {
                        config.cta.one && (
                            <Link
                                href={config.cta.one?.href}
                                onClick={() => trackEvent({
                                    name: "cta_click",
                                    params: {
                                        cta_name: "contact_us",
                                        cta_location: "navbar_desktop",
                                        destination: config.cta.one?.href || "/contact",
                                    },
                                })}
                                className={cn("text-sm text-white/70 transition whitespace-nowrap", config.cta.one?.variant === "primary" ? "bg-white text-black px-4 py-1.5 rounded-full font-medium whitespace-nowrap shrink-0" : "")}
                            >
                                {config.cta.one?.text}
                            </Link>
                        )
                    }
                </div>

                {/* Mobile Toggle */}
                <button
                    className="xl:hidden text-2xl z-[70] relative w-10 h-10 flex items-center justify-center text-white"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle Menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-[120] xl:hidden">
                        {/* Backdrop Blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={toggleMobileMenu}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />

                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute right-0 inset-y-0 h-screen w-[85vw] max-w-sm bg-black border-l border-white/10 flex flex-col p-8 pt-20 shadow-2xl overflow-y-auto"
                        >
                            {/* Inner Close Button for Mobile Menu */}
                            <button
                                onClick={toggleMobileMenu}
                                aria-label="Close Menu"
                                className="absolute top-6 right-8 text-2xl text-white w-10 h-10 flex items-center justify-center"
                            >
                                ✕
                            </button>

                            <ul className="flex flex-col gap-6 mt-4">
                                {config.menu.map((item, index) => {
                                    const isActive = isNavItemActive(item.href);
                                    return (
                                        <li key={item.href || item.label}>
                                            <div
                                                className="flex items-center justify-between group cursor-pointer"
                                                onClick={() => item.dropdown && toggleMobileDropdown(index)}
                                            >
                                                <Link
                                                    href={item.href || "#"}
                                                    aria-current={isActive ? "page" : undefined}
                                                    className={cn(
                                                        "inline-flex items-center gap-3 text-2xl font-syne font-bold transition min-h-11 py-1",
                                                        isActive
                                                            ? "text-white"
                                                            : "text-white/75 hover:text-white"
                                                    )}
                                                    onClick={(e) => {
                                                        if (item.dropdown) {
                                                            e.preventDefault();
                                                        } else {
                                                            setIsMobileMenuOpen(false);
                                                        }
                                                    }}
                                                >
                                                    {isActive && (
                                                        <span
                                                            aria-hidden="true"
                                                            className="h-2 w-2 rounded-full bg-white shrink-0"
                                                        />
                                                    )}
                                                    <span>{item.label}</span>
                                                </Link>
                                            {item.dropdown && (
                                                <span className={cn("text-xl transition-transform", mobileActiveDropdownIndex === index ? "rotate-180" : "")}>
                                                    ↓
                                                </span>
                                            )}
                                        </div>

                                        {/* Mobile Dropdown */}
                                        <AnimatePresence>
                                            {mobileActiveDropdownIndex === index && item.dropdown && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden mt-4 ml-4"
                                                >
                                                    {item.dropdown.map((dropdownItem, idx) => (
                                                        <div key={idx} className="mb-4">
                                                            <h4 className="text-xs uppercase text-white/40 mb-2">{dropdownItem.heading}</h4>
                                                            <ul className="flex flex-col gap-2">
                                                                {dropdownItem.links.map((link, lIdx) => (
                                                                    <li key={lIdx}>
                                                                        <a href={link.href} className="text-lg text-white/60">{link.text}</a>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </li>
                                    );
                                })}
                            </ul>

                            <div className="mt-auto pt-8 border-t border-white/10 mb-4">
                                {config.cta.one && (
                                    <Link
                                        href={config.cta.one.href}
                                        onClick={() => trackEvent({
                                            name: "cta_click",
                                            params: {
                                                cta_name: "contact_us",
                                                cta_location: "navbar_mobile",
                                                destination: config.cta.one?.href || "/contact",
                                            },
                                        })}
                                        className="block w-full text-center bg-white text-black py-4 rounded-full font-bold uppercase tracking-widest text-sm"
                                    >
                                        {config.cta.one.text}
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Dropdown */}
            <AnimatePresence>
                {isDropdownOpen && activeMenuItemIndex !== null && (
                    <motion.div
                        className="hidden xl:block absolute top-16 left-0 right-0 bg-black/95 border-t border-white/10"
                        variants={containerVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        onMouseEnter={() =>
                            closeTimeoutRef.current &&
                            clearTimeout(closeTimeoutRef.current)
                        }
                        onMouseLeave={closeDropdown}
                        onAnimationComplete={handleDropdownTransitionEnd}
                    >
                        <AnimatePresence mode="wait">
                            {config.menu[activeMenuItemIndex]?.dropdown && (
                                <motion.div
                                    key={activeMenuItemIndex}
                                    variants={contentVariants[animationDirection]}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    className="max-w-screen-xl mx-auto p-8"
                                >
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                                        {config.menu[
                                            activeMenuItemIndex
                                        ].dropdown?.map((col, i) => (
                                            <div key={i}>
                                                <h3 className="text-xs uppercase text-white/40 mb-2">
                                                    {col.heading}
                                                </h3>
                                                <ul className="space-y-1">
                                                    {col.links.map((link, j) => (
                                                        <li key={j}>
                                                            <a
                                                                href={link.href}
                                                                className="text-sm text-white/80 hover:text-white"
                                                            >
                                                                {link.text}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};