import { ongs } from "@/lib/infoOng";

export interface OngCard {
  name: string;
  description: string;
  image: string;
}

/**
 * Obtiene todas las ONGs para renderizar en tarjetas
 */
export function getOngsCards(): OngCard[] {
  return ongs.map((ong) => ({
    name: ong.name,
    description: ong.description,
    image: ong.image,
  }));
}
