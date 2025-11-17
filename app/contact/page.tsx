"use client";

import FormularioDeContacto from "@/components/formularioDeContacto/formularioDeContacto";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <>
      {/* Sección superior (fondo blanco) */}
      <section className="w-full pt-32 md:pt-40 pb-20 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Título */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-900 leading-tight"
            >
              <span className="block text-[#188d3f]">
                Un cambio real y positivo en Argentina.
              </span>
            </motion.h1>

            {/* Línea decorativa */}
            <motion.div
              variants={{
                hidden: { width: 0, opacity: 0 },
                visible: { width: "120px", opacity: 1 },
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-1 mx-auto mt-6 mb-8 rounded-full"
              style={{ backgroundColor: "#00422a" }}
            />

            {/* Descripción */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
            >
              La diversidad de beneficios, el apoyo a las ONGs y el compromiso
              social y ambiental se unen en un programa innovador que busca
              transformar vidas y construir un futuro más sostenible.
            </motion.p>
          </motion.div>
        </div>
      </section>
      <FormularioDeContacto />

      {/* Sección inferior (fondo verde) */}
      <div
        className="min-h-screen w-full pt-12 pb-12"
        style={{ backgroundColor: "#e6f5ea" }}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Info de contacto */}
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
              <h2
                className="text-2xl md:text-3xl font-bold mb-8 text-center"
                style={{ color: "#00422a" }}
              >
                Información de Contacto
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8">
                {/* Columna izquierda */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <MapPin
                      className="w-5 h-5 mt-0.5"
                      style={{ color: "#00422a" }}
                    />
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#00422a" }}
                      >
                        Dirección
                      </h3>
                      <p className="text-gray-700 text-sm">
                        Caseros 1213, San Isidro,
                        <br />
                        Provincia de Buenos Aires,
                        <br />
                        Argentina
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone
                      className="w-5 h-5 mt-0.5"
                      style={{ color: "#00422a" }}
                    />
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#00422a" }}
                      >
                        WhatsApp
                      </h3>
                      <a
                        href="https://wa.me/541156393261"
                        target="_blank"
                        className="text-gray-700 hover:underline text-sm"
                      >
                        +54-1156393261
                      </a>
                      <p className="text-xs text-gray-600">
                        CLUB TRIPLE IMPACTO
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail
                      className="w-5 h-5 mt-0.5"
                      style={{ color: "#00422a" }}
                    />
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#00422a" }}
                      >
                        Email
                      </h3>
                      <a
                        href="mailto:clubtripleimpacto@gmail.com"
                        className="text-gray-700 hover:underline text-sm"
                      >
                        clubtripleimpacto@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock
                      className="w-5 h-5 mt-0.5"
                      style={{ color: "#00422a" }}
                    />
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#00422a" }}
                      >
                        Horario
                      </h3>
                      <p className="text-gray-700 font-semibold text-sm">
                        24 HORAS
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mapa derecha */}
                <div className="rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d6579.355437679401!2d-58.5108571!3d-34.460328!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzTCsDI3JzM3LjIiUyA1OMKwMzAnMzkuMSJX!5e0!3m2!1ses!2smx!4v1763345231250!5m2!1ses!2smx"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    loading="lazy"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
        </div>
      </div>
    </>
  );
}
