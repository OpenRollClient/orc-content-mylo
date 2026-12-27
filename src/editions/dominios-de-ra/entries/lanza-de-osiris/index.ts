import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Lanza de Osiris",
    es: "Lanza de Osiris",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que el portador sea afectado por una Habilidad oponente, puedes desterrar Lanza de Osiris para anular esa Habilidad, y tu oponente debe botar 3 cartas.",
  flavorText:
    "El blanco fuego de Osiris entre en la tierra y la fecundó. Los hijos del mundo crecieron fuertes, llenos de luz. Algunos, incluso, llevan el poema del viejo dios en sus gargantas.",
  behavior: [],
  deferredReason:
    "Requires filtering an opposing-ability response (including Talismans and Enter triggers) specifically to abilities affecting the bearer.",
  source: {
    recordId: 1811,
    torSlug: "lanza-de-osiris",
    catalogueName: "lanza de osiris",
  },
} satisfies IMyloCardEntry;
