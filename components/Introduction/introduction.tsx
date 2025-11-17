"use client";

import { motion } from "framer-motion";
import { Users, ShoppingCart, Heart, Target } from "lucide-react";

export default function Introduction() {
  // Variants para animaciones
  const titleVariant = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  // Animación con stagger para las cards
  const containerVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  return (
    <section className="w-full py-16 md:py-24 relative overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-white z-0"></div>
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 z-0"
        style={{
          backgroundImage: "url('/hero-background.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Título con animación */}
        <motion.h2
          variants={titleVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16 text-center"
          style={{ color: "#00422a" }}
        >
          Somos una comunidad que genera un cambio real y positivo en{" "}
          <span style={{ color: "#188d3f" }}>Argentina</span>.
        </motion.h2>

        {/* Grid animado */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12"
        >
          {/* CARD 1 */}
          <motion.div
            variants={cardVariant}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative p-6 md:p-8 bg-white rounded-xl border-2 border-solid shadow-sm hover:shadow-md transition-all"
            style={{ borderColor: "#188d3f" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                style={{ backgroundColor: "#00422a" }}
              >
                01
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-md flex items-center justify-center">
                <Target className="w-8 h-8" style={{ color: "#00422a" }} />
              </div>
            </div>

            <h3
              className="text-xl md:text-2xl font-bold mb-3"
              style={{ color: "#00422a" }}
            >
              La{" "}
              <span style={{ color: "#188d3f" }}>
                COMUNIDAD CLUB TRIPLE IMPACTO
              </span>
            </h3>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
              nace con la misión de generar un impacto positivo en la sociedad y
              en el ambiente a través de la unión y colaboración entre
              ciudadanos, gobiernos, empresas, ONGs y emprendedores.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            variants={cardVariant}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative p-6 md:p-8 bg-white rounded-xl border-2 border-solid shadow-sm hover:shadow-md transition-all"
            style={{ borderColor: "#188d3f" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                style={{ backgroundColor: "#00422a" }}
              >
                02
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-md flex items-center justify-center">
                <ShoppingCart
                  className="w-8 h-8"
                  style={{ color: "#00422a" }}
                />
              </div>
            </div>

            <h3
              className="text-xl md:text-2xl font-bold mb-3"
              style={{ color: "#00422a" }}
            >
              Nuestro Propósito
            </h3>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              Nuestro propósito es construir un espacio de encuentro donde
              personas y organizaciones comprometidas con el triple impacto
              —social, ambiental y económico— puedan compartir experiencias,
              recursos y conocimientos para impulsar proyectos que mejoren la
              vida de las personas y del planeta.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            variants={cardVariant}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative p-6 md:p-8 bg-white rounded-xl border-2 border-solid shadow-sm hover:shadow-md transition-all"
            style={{ borderColor: "#188d3f" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                style={{ backgroundColor: "#00422a" }}
              >
                03
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-md flex items-center justify-center">
                <Heart className="w-8 h-8" style={{ color: "#00422a" }} />
              </div>
            </div>

            <h3
              className="text-xl md:text-2xl font-bold mb-3"
              style={{ color: "#00422a" }}
            >
              Nuestra Visión
            </h3>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              Queremos consolidarnos como una comunidad líder en sostenibilidad,
              reconocida por inspirar y demostrar que, cuando trabajamos juntos
              con transparencia, innovación y colaboración, es posible
              transformar la solidaridad en un movimiento colectivo capaz de
              generar un cambio real y duradero.
            </p>
          </motion.div>

          {/* CARD 4 */}
          <motion.div
            variants={cardVariant}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative p-6 md:p-8 bg-white rounded-xl border-2 border-solid shadow-sm hover:shadow-md transition-all"
            style={{ borderColor: "#188d3f" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                style={{ backgroundColor: "#00422a" }}
              >
                04
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-md flex items-center justify-center">
                <Users className="w-8 h-8" style={{ color: "#00422a" }} />
              </div>
            </div>

            <h3
              className="text-xl md:text-2xl font-bold mb-3"
              style={{ color: "#00422a" }}
            >
              Únete a la Comunidad
            </h3>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
              Te invitamos a unirte a esta comunidad que forma parte de un
              movimiento global de impacto positivo. Con tu adhesión, no solo
              obtienes beneficios, sino que también participas en la
              construcción de un ecosistema donde la economía circular hace real
              la visión de un mundo mejor.
            </p>

            <a
              href="/contact"
              className="inline-block text-sm md:text-base font-medium underline"
              style={{ color: "#188d3f" }}
            >
              Hacé click aquí para sumarte
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
