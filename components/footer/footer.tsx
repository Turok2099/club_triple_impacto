"use client";

import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  return (
    <footer
      className="w-full py-8 px-4 text-white"
      style={{ backgroundColor: "#00422a" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Título y Copyright */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">CLUB TRIPLE IMPACTO</h3>
            <p className="text-sm">
              Copyright © 2025 Todos los derechos reservados - CLUB TRIPLE
              IMPACTO
            </p>
          </div>

          {/* Redes Sociales */}
          <div className="flex gap-4">
            <Link
              href="https://www.instagram.com/comunidadclubtripleimpacto"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              onMouseEnter={() => setHoveredIcon("instagram")}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <Instagram
                className="w-9 h-9 transition-colors duration-300"
                style={{
                  color: hoveredIcon === "instagram" ? "#ffffff" : "#188d3f",
                }}
              />
            </Link>

            <Link
              href="https://www.linkedin.com/company/comunidad-club-triple-impacto"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              onMouseEnter={() => setHoveredIcon("linkedin")}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <Linkedin
                className="w-9 h-9 transition-colors duration-300"
                style={{
                  color: hoveredIcon === "linkedin" ? "#ffffff" : "#188d3f",
                }}
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
