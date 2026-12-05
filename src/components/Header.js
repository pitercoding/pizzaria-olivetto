"use client";

import Link from "next/link";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuLinks = [
    { href: "/", label: "Início" },
    { href: "/gallery", label: "Galeria" },
    { href: "/menu.pdf", label: "Menu", isPdf: true },
    { href: "/bebidas.pdf", label: "Bebidas", isPdf: true },
    { href: "/reservations", label: "Reservas" },
    { href: "/contact", label: "Contato" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Restaurant name (links to the home page) */}
        <Link href="/" className="text-2xl font-bold font-serif-footer">
          Pizzaria Olivetto
        </Link>

        {/* Desktop menu */}
        <nav
          aria-label="Menu principal"
          className="space-x-4 lg:space-x-6 hidden md:flex font-sans-footer"
        >
          {menuLinks.map((link) =>
            link.isPdf ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:translate-x-1 transition-transform duration-200"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-black hover:translate-x-1 transition-transform duration-200"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Social icons + Hamburger */}
        <div className="flex items-center space-x-4 md:space-x-2">
          <div className="flex gap-4 text-2xl">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 -m-2 text-black hover:scale-110 transition-transform duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="p-2 -m-2 text-black hover:scale-110 transition-transform duration-300"
            >
              <FaTiktok />
            </a>
          </div>

          {/* Animated hamburger */}
          <button
            type="button"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="md:hidden flex flex-col justify-between w-6 h-5 relative z-50 after:absolute after:-inset-2 after:content-['']"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span
              className={`block h-0.5 w-full bg-black transform transition duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-black transition duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-black transform transition duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menu principal (celular)"
          className="flex flex-col px-4 pb-2 bg-white md:hidden overflow-hidden font-sans-footer"
        >
          {menuLinks.map((link) =>
            link.isPdf ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-black hover:translate-x-2 transition-transform duration-200"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-black hover:translate-x-2 transition-transform duration-200"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}