"use client";

import { useState } from "react";

export default function FormularioDeContacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    mensaje: "",
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario
    console.log("Formulario enviado:", formData);
  };

  return (
    <section
      className="w-full py-12 md:py-16"
      style={{ backgroundColor: "#e6f5ea" }}
    >
      <div className="w-full max-w-4xl mx-auto px-4">
        {/* Bloque del formulario con fondo blanco */}
        <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
          <h2
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
            style={{ color: "#00422a" }}
          >
            Contáctanos y eligí a que ONG querés acompañar
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Campo Nombre */}
              <div>
                <label
                  htmlFor="nombre"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#00422a" }}
                >
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Nombre completo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors"
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#00422a",
                    borderColor: "#d1d5db",
                  }}
                />
              </div>

              {/* Campo Teléfono */}
              <div>
                <label
                  htmlFor="telefono"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "#00422a" }}
                >
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="Número de teléfono"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors"
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#00422a",
                    borderColor: "#d1d5db",
                  }}
                />
              </div>
            </div>

            {/* Campo Correo Electrónico */}
            <div>
              <label
                htmlFor="correo"
                className="block text-sm font-medium mb-2"
                style={{ color: "#00422a" }}
              >
                Correo electrónico <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                required
                value={formData.correo}
                onChange={handleChange}
                placeholder="Correo electrónico"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#00422a",
                  borderColor: "#d1d5db",
                }}
              />
            </div>

            {/* Campo Mensaje */}
            <div>
              <label
                htmlFor="mensaje"
                className="block text-sm font-medium mb-2"
                style={{ color: "#00422a" }}
              >
                Mensaje <span className="text-red-500">*</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Tu mensaje"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors resize-none"
                style={{
                  backgroundColor: "#ffffff",
                  color: "#00422a",
                  borderColor: "#d1d5db",
                }}
              />
            </div>

            {/* Botón Enviar */}
            <div>
              <button
                type="submit"
                className="w-full px-6 py-4 rounded-lg font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                  backgroundColor: isHovered ? "#188d3f" : "#00422a",
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
