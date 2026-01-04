"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import { signOut } from "firebase/auth";
import { usePathname } from "next/navigation";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { triggerHaptic } from "@/lib/haptics";

/* ===== SEARCH DATA (TEMP) ===== */
const SEARCH_ITEMS = [
  { label: "Ind AS Framework", href: "/subjects/fr/ind-as-framework" },
  { label: "FR – Assets & Liabilities", href: "/subjects/fr" },
  { label: "FR PYQ – May 2024", href: "/pyq/fr" },
];

export default function Navbar() {
  const { user } = useAuth();
  const pathname = usePathname();

  const [openDropdown, setOpenDropdown] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  /* ---------- Dropdown hover logic (FIXED) ---------- */
  const openMenu = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(true);
  };

  const closeMenu = () => {
    dropdownTimeout.current = setTimeout(() => {
      setOpenDropdown(false);
    }, 150); // 👈 small delay = allows mouse travel
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3 hover-lift pressable">
            <Image src="/logo.svg" alt="Logo" width={34} height={34} />
            <span className="font-semibold text-lg text-gray-900 dark:text-white">
              CA Final Smart Prep
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-6">

            <NavLink href="/" active={pathname === "/"}>Home</NavLink>
            <NavLink href="/subjects" active={pathname.startsWith("/subjects")}>Subjects</NavLink>
            <NavLink href="/dashboard" active={pathname.startsWith("/dashboard")}>Dashboard</NavLink>

            {/* SEARCH */}
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search chapters, PYQs…"
                className="w-64 px-4 py-2 rounded-full
                           bg-gray-800/80 text-white placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {search && (
                <div className="absolute top-12 left-0 w-full bg-white dark:bg-gray-900
                                border dark:border-gray-800 rounded-xl shadow-xl">
                  {SEARCH_ITEMS.filter(i =>
                    i.label.toLowerCase().includes(search.toLowerCase())
                  ).map(i => (
                    <Link
                      key={i.href}
                      href={i.href}
                      onClick={() => setSearch("")}
                      className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      {i.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* USER / LOGIN */}
            {user ? (
              <div
                className="relative"
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
              >
                {/* Trigger */}
                <button className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-white/10">
                  <img
                    src={user.photoURL || "/avatar.png"}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <span className="text-sm text-white">
                    {user.displayName?.split(" ")[0]}
                  </span>
                </button>

                {/* Dropdown */}
                <div
                  onMouseEnter={openMenu}
                  onMouseLeave={closeMenu}
                  className={`absolute right-0 mt-2 w-48
                    bg-white dark:bg-gray-900
                    border dark:border-gray-800
                    rounded-xl shadow-xl overflow-hidden
                    transition-all duration-150
                    ${openDropdown
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2 pointer-events-none"}`}
                >
                  <DropdownItem href="/profile">Profile</DropdownItem>
                  <DropdownItem href="/settings">Settings</DropdownItem>

                  <button
                    onClick={() => signOut(auth)}
                    className="w-full text-left px-4 py-3 text-red-600
                               hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-500"
              >
                Login
              </Link>
            )}
          </div>

          {/* MOBILE AVATAR */}
          {user && (
            <button
              onClick={() => {
                triggerHaptic("medium");
                setOpenMobileMenu(true);
              }}
              className="md:hidden w-10 h-10 rounded-full overflow-hidden"
            >
              <img
                src={user.photoURL || "/avatar.png"}
                className="w-full h-full object-cover"
              />
            </button>
          )}
        </nav>
      </header>

      {/* ================= MOBILE MENU ================= */}
      {openMobileMenu && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setOpenMobileMenu(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-900
                       shadow-2xl p-6 animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 pb-6 border-b dark:border-gray-800">
              <img
                src={user?.photoURL || "/avatar.png"}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{user?.displayName}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
            </div>

            <nav className="mt-6 space-y-2">
              <MobileItem href="/">Home</MobileItem>
              <MobileItem href="/subjects">Subjects</MobileItem>
              <MobileItem href="/dashboard">Dashboard</MobileItem>
              <MobileItem href="/profile">Profile</MobileItem>
              <MobileItem href="/settings">Settings</MobileItem>
            </nav>

            <button
              onClick={() => signOut(auth)}
              className="mt-8 w-full text-left px-5 py-4 rounded-xl
                         text-red-600 bg-red-50 dark:bg-red-900/10"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ================= HELPERS ================= */

function NavLink({ href, active, children }: any) {
  return (
    <Link
      href={href}
      className={`relative px-3 py-2 transition-all
        ${active ? "text-blue-400 after:w-full" : "text-white after:w-0"}
        after:absolute after:left-0 after:-bottom-1 after:h-[2px]
        after:bg-blue-500 after:transition-all`}
    >
      {children}
    </Link>
  );
}

function DropdownItem({ href, children }: any) {
  return (
    <Link
      href={href}
      className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {children}
    </Link>
  );
}

function MobileItem({ href, children }: any) {
  return (
    <Link
      href={href}
      className="block px-4 py-3 rounded-lg
                 hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {children}
    </Link>
  );
}
