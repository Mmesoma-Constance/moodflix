"use client";

import { useState } from "react";
import Logo from "@/app/components/layout/Logo";
import Button from "../../ui/Button";
import NavLinks from "@/app/components/layout/NavLinks";
import { Settings, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="font-display px-6 lg:px-14 py-7 flex flex-row justify-between items-center relative">
      <Logo />

      {/* Desktop nav links - hidden on mobile */}
      <ul className="hidden lg:flex flex-row gap-4">
        <NavLinks />
      </ul>

      {/* Desktop right side actions */}
      <ul className="hidden lg:flex flex-row gap-6 items-center">
        <li>
          <Button variant="primary" size="md" className="p-6">
            Surprise
          </Button>
        </li>
        <li>
          <Settings className="h-6 w-6 text-white hover:text-cyan-500 cursor-pointer" />
        </li>
      </ul>

      {/* Mobile menu toggle button */}
      <button
        className="lg:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
      </button>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 flex flex-col items-center gap-6 py-8 lg:hidden z-50">
          <ul className="flex flex-col items-center gap-4">
            <NavLinks onLinkClick={() => setIsOpen(false)} />
          </ul>
          <Button
            variant="primary"
            size="md"
            className="p-6"
            onClick={() => setIsOpen(false)}
          >
            Surprise
          </Button>
          <Settings className="h-6 w-6 text-white hover:text-cyan-500 cursor-pointer" />
        </div>
      )}
    </nav>
  );
}