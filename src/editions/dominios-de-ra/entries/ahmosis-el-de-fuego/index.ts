import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Ahmosis el de Fuego",
    es: "Ahmosis el de Fuego",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Ahmosis el de Fuego esté en tu Línea de Defensa, tus Aliados ganan 1 a la fuerza. En respuesta a que sea afectado por una Habilidad oponente, puedes pagar 2 Oros para anular esa Habilidad y subir esta carta a tu Mano.",
  flavorText:
    "Soy el gran guerrero de Horus, yo, hijo de Abana. No soy un rey, ni un soldado, soy un Faraón, quien se me oponga, se opone a los dioses.",
  behavior: [],
  deferredReason:
    "Requires filtering an opposing-ability response specifically to abilities targeting Ahmosis to cancel them and return self to Hand.",
  source: {
    recordId: 1843,
    torSlug: "ahmosis-el-de-fuego",
    catalogueName: "ahmosis el de fuego",
  },
} satisfies IMyloCardEntry;
