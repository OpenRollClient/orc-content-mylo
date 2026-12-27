import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "013",
  name: {
    en: "Shu",
    es: "Shu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Shu esté en juego, en respuesta a que juegues un Talismán, puedes pagar 2 Oros para que no pueda ser anulado.",
  flavorText:
    "Soy el viento, tu aliento vital y el padre de la inteligencia. Mi reino está sobre tus pensamientos, flotando en la nube de tus sueños.",
  behavior: [],
  deferredReason:
    "Requires responding to own Talisman play to grant CannotBeCountered to the pending card on the response stack.",
  source: {
    recordId: 1761,
    torSlug: "shu",
    catalogueName: "shu",
  },
} satisfies IMyloCardEntry;
