"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Gem,
  Heart,
  Search,
  ShoppingBag,
  User,
  Phone,
  ChevronDown,
} from "lucide-react";
import { cn } from "../../../utils"; // Assuming you have a utility for conditional classes like ShadCN
// Assuming you have a utility for conditional classes like ShadCN

// Data for the mega menu
const GEMSTONE_DATA = {
  premium: [
    { name: "Alexandrite", href: "#" },
    { name: "Alexandrite Cats Eye", href: "#" },
    { name: "Burmese Ruby", href: "#" },
    { name: "Carving Gem Stones", href: "#" },
    { name: "Exclusive Blue Sapphire", href: "#" },
    { name: "Exclusive Cats Eye", href: "#" },
    { name: "Exclusive Emerald", href: "#" },
    { name: "Exclusive Ruby", href: "#" },
  ],
  semiPrecious: [
    { name: "Agate", href: "#" },
    { name: "Amber", href: "#" },
    { name: "Amethyst", href: "#" },
    { name: "Apatite Cat's Eye", href: "#" },
    { name: "Aquamarine", href: "#" },
    { name: "Aventurine", href: "#" },
    { name: "Azurite", href: "#" },
    { name: "Black Tourmaline", href: "#" },
  ],
  precious: [
    { name: "Green Sapphire", href: "#" },
    { name: "Keshi Pearl", href: "#" },
    { name: "Navratna", href: "#" },
    { name: "Pink Sapphire", href: "#" },
    { name: "Pitambari Neelam", href: "#" },
    { name: "Sapphire", href: "#" },
    { name: "Star Ruby", href: "#" },
    { name: "White Coral", href: "#" },
  ],
};

const NAV_LINKS = [
  { name: "Precious Gemstone", href: "/precious-gemstone" },
  { name: "Gemstones", href: "/gemstones", megaMenu: true },
  { name: "Birth Stones", href: "/birth-stones" },
  { name: "Rudraksha", href: "/rudraksha" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const IconWithBadge = ({
    icon: Icon,
    "aria-label": ariaLabel,
    count = 0,
  }) => (
    <button
      className="relative p-2 rounded-full transition-colors hover:bg-gray-200/70"
      aria-label={ariaLabel}
    >
      <Icon className="h-5 w-5 text-gray-700" />
      <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs font-semibold text-white">
        {count}
      </span>
    </button>
  );

  const renderNavLinks = (isScrolled = false) => (
    <nav className="flex items-center gap-6 lg:gap-8">
      {NAV_LINKS.map((link) => (
        <div key={link.name} className="group relative">
          <Link
            href={link.href}
            className="flex items-center gap-1 text-sm font-medium uppercase tracking-wider text-gray-700 transition-colors hover:text-red-600"
          >
            {link.name}
            {link.megaMenu}
          </Link>
          {link.megaMenu && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="w-[60vw] max-w-4xl grid grid-cols-3 gap-8 rounded-md border bg-white p-6 shadow-lg">
                {/* Premium Gemstones */}
                <div>
                  <h3 className="mb-4 font-bold text-gray-800">
                    PREMIUM GEMSTONES
                  </h3>
                  <div className="flex flex-col space-y-2">
                    {GEMSTONE_DATA.premium.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm text-gray-600 hover:text-red-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="#"
                      className="mt-2 text-sm font-bold text-red-600"
                    >
                      View All
                    </Link>
                  </div>
                </div>
                {/* Semi-Precious Gemstones */}
                <div>
                  <h3 className="mb-4 font-bold text-gray-800">
                    SEMI-PRECIOUS GEMSTONES
                  </h3>
                  <div className="flex flex-col space-y-2">
                    {GEMSTONE_DATA.semiPrecious.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm text-gray-600 hover:text-red-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="#"
                      className="mt-2 text-sm font-bold text-red-600"
                    >
                      View All
                    </Link>
                  </div>
                </div>
                {/* Precious Gemstones */}
                <div>
                  <h3 className="mb-4 font-bold text-gray-800">
                    PRECIOUS GEMSTONES
                  </h3>
                  <div className="flex flex-col space-y-2">
                    {GEMSTONE_DATA.precious.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm text-gray-600 hover:text-red-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="#"
                      className="mt-2 text-sm font-bold text-red-600"
                    >
                      View All
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm">
      {/* Initial Header Layout (Top of page) */}
      <div
        className={cn(
          "transition-all duration-300",
          isScrolled && "opacity-0 invisible -translate-y-full absolute"
        )}
      >
        {/* Top bar */}
        <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-3 text-sm">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-gray-600" />
            <span>+91 7264 999 000</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 p-2">
              <Search className="h-5 w-5" /> Search
            </button>
            <button className="flex items-center gap-1 p-2">
              <User className="h-5 w-5" /> Account
            </button>
            <IconWithBadge icon={Heart} aria-label="Wishlist" count={0} />
            <IconWithBadge icon={ShoppingBag} aria-label="Cart" count={0} />
          </div>
        </div>
        {/* Logo */}
        <div className="mx-auto flex h-20 max-w-screen-xl items-center justify-center px-6">
          <Link href="/" className="flex flex-col items-center">
            <Gem className="h-9 w-9 text-red-600" />
            <span className="text-2xl font-semibold tracking-wider text-gray-800">
              EloraGems
            </span>
          </Link>
        </div>
        {/* Nav */}
        <div className="h-14 flex items-center justify-center">
          {renderNavLinks()}
        </div>
      </div>

      {/* Scrolled Header Layout */}
      <div
        className={cn(
          "transition-all duration-300",
          !isScrolled && "opacity-0 invisible translate-y-full absolute"
        )}
      >
        <div className="mx-auto flex h-20 max-w-screen-xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <Gem className="h-8 w-8 text-red-600" />
            <span className="font-bold text-2xl text-gray-800">EloraGems</span>
          </Link>

          <div className="hidden lg:flex">{renderNavLinks(true)}</div>

          <div className="flex items-center justify-end gap-2">
            <button
              className="p-2 rounded-full transition-colors hover:bg-gray-200/70"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-gray-700" />
            </button>
            <button
              className="p-2 rounded-full transition-colors hover:bg-gray-200/70"
              aria-label="Account"
            >
              <User className="h-5 w-5 text-gray-700" />
            </button>
            <IconWithBadge icon={Heart} aria-label="Wishlist" count={0} />
            <IconWithBadge icon={ShoppingBag} aria-label="Cart" count={0} />
          </div>
        </div>
      </div>
    </header>
  );
}
