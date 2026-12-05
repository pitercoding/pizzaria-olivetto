"use client";

import Link from "next/link";
import { FaInstagram, FaTiktok, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
        {/* Column 1 - Name and address */}
        <div>
          <h3 className="text-[18px] font-sans font-bold mb-2">
            Pizzaria Olivetto
          </h3>
          <p className="text-[14px] font-sans">
            Av. Pres. Vargas, 590, Rio de Janeiro, Brasil
          </p>
        </div>

        {/* Column 2 - Quick links */}
        <div>
          <h3 className="text-[18px] font-sans font-bold mb-2">
            Links Rápidos
          </h3>
          <ul className="text-[14px] font-sans">
            <li>
              <Link href="/gallery" className="block py-2">Galeria</Link>
            </li>
            <li>
              <a href="/menu.pdf" target="_blank" rel="noopener noreferrer" className="block py-2">
                Menu
              </a>
            </li>
            <li>
              <a href="/bebidas.pdf" target="_blank" rel="noopener noreferrer" className="block py-2">Bebidas</a>
            </li>
            <li>
              <Link href="/reservations" className="block py-2">Reservas</Link>
            </li>
            <li>
              <Link href="/contact" className="block py-2">Contato</Link>
            </li>
          </ul>
        </div>

        {/* Column 3 - Social networks */}
        <div>
          <h3 className="text-[18px] font-sans font-bold mb-2">
            Redes Sociais
          </h3>
          <div className="flex gap-4 text-2xl font-sans-footer">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 -m-2 text-white hover:scale-110 transition-transform duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="p-2 -m-2 text-white hover:scale-110 transition-transform duration-300"
            >
              <FaTiktok />
            </a>
          </div>
        </div>
      </div>

      {/* Credits line */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center">
        <p className="text-sm text-gray-400 font-sans">
          Desenvolvido por <span className="font-semibold">Piter Gomes</span>
        </p>
        <div className="flex justify-center gap-4 mt-2">
          <a
            href="https://github.com/pitercoding"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 -m-2 text-gray-400 hover:text-blue-500 transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/piter-gomes-4a39281a1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 -m-2 text-gray-400 hover:text-blue-500 transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
