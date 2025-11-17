import Hero from "@/components/hero/hero";
import FormularioDeContacto from "@/components/formularioDeContacto/formularioDeContacto";
import TarjetasFundaciones from "@/components/tarjetasFundaciones/tarjetasFundaciones";
import Introduction from "@/components/Introduction/introduction";

export default function Home() {
  return (
    <div>
      <Hero />
      <Introduction />
      <TarjetasFundaciones />
      <FormularioDeContacto />
    </div>
  );
}
