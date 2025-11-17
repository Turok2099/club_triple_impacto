"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="w-full lg:min-h-screen h-full m-auto flex items-center justify-center py-20 bg-gray-50">
      <div className="w-full h-full flex flex-col justify-center items-center sm:px-4 px-2">
        <div className="lg:w-[90%] w-full mx-auto flex flex-col lg:gap-6 lg:flex-row items-center justify-center">
          {/* Sección de imágenes */}
          <div className="relative mb-8 lg:mb-0">
            {/* Imagen lateral 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute z-20 lg:left-[2rem] -top-4 left-[1rem] lg:w-[8rem] lg:h-[8rem] sm:w-[6rem] sm:h-[6rem] w-[3rem] h-[3rem] rounded-full overflow-hidden border-4 border-white shadow-lg"
            >
              <Image
                src="/hero-background.jpg"
                alt="Side Image 1"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Imagen lateral 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute z-20 lg:top-[12rem] sm:top-[11rem] top-[5rem] sm:-left-[3rem] -left-[2rem] lg:w-[8rem] lg:h-[8rem] sm:w-[6rem] sm:h-[6rem] w-[3rem] h-[3rem] rounded-full overflow-hidden border-4 border-white shadow-lg"
            >
              <Image
                src="/hero-background.jpg"
                alt="Side Image 2"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Imagen lateral 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute z-20 lg:top-[23rem] sm:top-[20.5rem] top-[10.5rem] left-[2rem] lg:w-[8rem] lg:h-[8rem] sm:w-[6rem] sm:h-[6rem] w-[3rem] h-[3rem] rounded-full overflow-hidden border-4 border-white shadow-lg"
            >
              <Image
                src="/hero-background.jpg"
                alt="Side Image 3"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Imagen principal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative lg:w-[30rem] lg:h-[30rem] sm:w-[25rem] sm:h-[25rem] w-[12rem] h-[12rem] rounded-full overflow-hidden"
              style={{
                outline: "4px solid #188d3f",
                outlineOffset: "0.77em",
              }}
            >
              <Image
                src="/hero-background.jpg"
                alt="About us"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Sección de contenido */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:w-[60%] p-4 w-full h-full shadow-xl flex flex-col justify-center items-center sm:px-6 px-4 rounded-xl bg-white my-8 lg:my-12"
            style={{
              boxShadow:
                "0 20px 25px -5px rgba(24, 141, 63, 0.2), 0 10px 10px -5px rgba(24, 141, 63, 0.1)",
            }}
          >
            <p className="md:text-3xl text-2xl text-center font-bold my-5 text-gray-800">
              La comunidad{" "}
              <span style={{ color: "#188d3f" }}>Club Triple Impacto</span>
            </p>

            <div className="md:text-xl sm:text-lg text-base mt-2 text-justify sm:px-2 text-gray-700 space-y-4">
              <p>
                Nace con la misión de generar un impacto positivo en la sociedad
                y en el ambiente a través de la unión y colaboración entre
                ciudadanos, gobiernos, empresas, ONGs y emprendedores.
              </p>

              <p>
                Nuestro propósito es construir un espacio de encuentro donde
                personas y organizaciones comprometidas con el triple impacto
                —social, ambiental y económico— puedan compartir experiencias,
                recursos y conocimientos para impulsar proyectos que mejoren la
                vida de las personas y del planeta.
              </p>

              <p>
                Queremos consolidarnos como una comunidad líder en
                sostenibilidad, reconocida por inspirar y demostrar que, cuando
                trabajamos juntos con transparencia, innovación y colaboración,
                es posible transformar la solidaridad en un movimiento colectivo
                capaz de generar un cambio real y duradero.
              </p>

              <p>
                Te invitamos a unirte a esta comunidad que forma parte de un
                movimiento global de impacto positivo. Con tu adhesión, no solo
                obtienes beneficios, sino que también participas en la
                construcción de un ecosistema donde la economía circular hace
                real la visión de un mundo mejor.
              </p>
            </div>

            {/* Botón */}
            <Link
              href="/contact"
              className="lg:mt-10 mt-6 lg:px-6 px-4 lg:py-4 py-2 rounded-sm lg:text-xl text-lg text-white font-semibold transition-colors hover:opacity-90"
              style={{ backgroundColor: "#188d3f" }}
            >
              Sumarse
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
