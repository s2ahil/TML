
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Timetable", href: "/Timetable" },
    { name: "PDFs", href: "/Pdfs" },
    { name: "Extras", href: "/Extras" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
            T
          </div>
          <span className="text-xl font-bold text-gray-900">
            TML
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <span className="text-2xl">×</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>

        {/* Links */}
        <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`}>
          <ul className="mt-4 flex flex-col gap-2 rounded-lg bg-gray-50 p-4 md:mt-0 md:flex-row md:gap-8 md:bg-white md:p-0">

            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 md:p-0 md:hover:bg-transparent"
                >
                  {link.name}
                </Link>
              </li>
            ))}

          </ul>
        </div>

      </div>
    </nav>
  );
}
