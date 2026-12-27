import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Neftis",
    es: "Neftis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente puedes agrupar a Neftis. Si es el único Aliado declarado bloqueador duplica su fuerza.",
  flavorText:
    "Defensora solitaria, habitante de las fronteras más lejanas. Siempre has estado sola, triste viajera, encontrarás tu destino cuando regreses donde perteneces y seas reconocida como lo que eres: La Señora del Hogar.",
  behavior: [],
  deferredReason:
    "Requires an OnlyDeclaredBlocker condition checking that Neftis is the sole blocker declared this combat.",
  source: {
    recordId: 1823,
    torSlug: "neftis",
    catalogueName: "neftis",
  },
} satisfies IMyloCardEntry;
