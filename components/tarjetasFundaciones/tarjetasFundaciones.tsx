"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getOngsCards } from "./logicaTarjetas";

export default function TarjetasFundaciones() {
  const ongsCards = getOngsCards();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = 360;
    const gap = 16;
    const step = cardWidth + gap;

    const scrollStep = () => {
      if (!container) return;
      container.scrollBy({ left: step, behavior: "smooth" });

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 20
      ) {
        // volver al inicio después de una pequeña pausa
        setTimeout(() => {
          container.scrollTo({ left: 0, behavior: "smooth" });
        }, 700);
      }
    };

    scrollIntervalRef.current = setInterval(scrollStep, 5000);
    return () => clearInterval(scrollIntervalRef.current as NodeJS.Timeout);
  }, []);

  const scrollLeft = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cardWidth = 360;
    const gap = 16;
    container.scrollBy({ left: -(cardWidth + gap), behavior: "smooth" });
  };

  const scrollRight = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cardWidth = 360;
    const gap = 16;
    container.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
  };

  return (
    <div className="mt-12 mb-20 w-full px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
          style={{ color: "#00422a" }}
        >
          Nuestras ONGs
        </h2>
      </div>
      <div className="max-w-7xl mx-auto relative flex items-center justify-center">
        {/* Flecha izquierda */}
        <button
          onClick={scrollLeft}
          aria-label="Anterior"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30
                     bg-green-800 text-white p-3 rounded-full shadow-lg
                     hover:bg-green-900 transition-all duration-300
                     hover:scale-110 active:scale-95
                     hidden md:flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Flecha derecha */}
        <button
          onClick={scrollRight}
          aria-label="Siguiente"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-30
                     bg-green-800 text-white p-3 rounded-full shadow-lg
                     hover:bg-green-900 transition-all duration-300
                     hover:scale-110 active:scale-95
                     hidden md:flex items-center justify-center"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Contenedor con ancho fijo para mostrar exactamente 3 cards */}
        <div
          className="overflow-hidden"
          style={{
            width: "1112px", // 3 cards (360px * 3) + 2 gaps (16px * 2) = 1112px
            maxWidth: "100%",
          }}
        >
          <div
            ref={scrollContainerRef}
            className="flex gap-4 py-4 overflow-x-auto overflow-y-visible scroll-smooth select-none
                       [&::-webkit-scrollbar]:hidden"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {ongsCards.map((ong, index) => (
              <article
                key={index}
                className="
                shrink-0
                min-w-[360px] max-w-[360px]
                bg-white rounded-2xl border border-gray-100
                shadow-md hover:shadow-xl transition-all duration-300
                hover:scale-[1.015] overflow-hidden
              "
              >
                <div className="relative h-64 w-full bg-green-800 flex items-center justify-center">
                  <Image
                    src={ong.image}
                    alt={ong.name}
                    fill
                    className="object-contain p-6"
                    sizes="360px"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {ong.name}
                  </h3>
                  <p className="text-gray-600 text-sm min-h-[72px] mb-4 line-clamp-3">
                    {ong.description}
                  </p>
                  <div className="flex justify-center">
                    <button className="bg-green-800 text-white py-2 px-6 rounded-full text-sm font-medium shadow-sm hover:bg-green-900 transition-all">
                      Conocer más
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
