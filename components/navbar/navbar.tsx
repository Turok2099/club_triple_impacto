"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Cambiar fondo cuando se hace scroll más de 50px
      setScrolled(window.scrollY > 50);
    };

    if (isHome) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [isHome]);

  // Cerrar menú cuando cambia la ruta
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // En home: transparente si no hay scroll, oscuro si hay scroll
  // En otras páginas: siempre oscuro
  const shouldHaveDarkBg = isHome ? scrolled : true;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-20 text-white px-4 py-6 transition-colors duration-300"
        style={{
          backgroundColor: shouldHaveDarkBg ? "#00422a" : "transparent",
        }}
      >
        <Link href="/" className="cursor-pointer">
          <Image src="/logo.png" alt="Logo" width={150} height={150} />
        </Link>

        {/* Menú desktop - oculto en móviles */}
        <ul className="hidden md:flex gap-4">
          <li>
            <Link href="/" className="hover:text-gray-300">
              Inicio
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-gray-300">
              Sobre Nosotros
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-300">
              Contacto
            </Link>
          </li>
        </ul>

        {/* Botón hamburguesa - visible solo en móviles */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Menú móvil desplegable */}
      <div
        className={`fixed top-20 right-0 h-[calc(100vh-5rem)] w-1/2 z-40 transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          backgroundColor: "#00422a",
        }}
      >
        <ul className="flex flex-col p-4 space-y-4">
          <li>
            <Link
              href="/"
              className="block py-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="block py-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre Nosotros
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="block py-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
