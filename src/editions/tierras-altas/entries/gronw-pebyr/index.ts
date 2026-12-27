import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "245",
  name: {
    en: "Gronw Pebyr",
    es: "Gronw Pebyr",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Gronw Pebyr gana 1 a la fuerza por cada Tótem que tengas en juego. Si tienes 3 o más Tótem en juego, es Imbloqueable.",
  flavorText:
    "Un siniestro ser esconde sus secretos, las profundas cavernas montañosas serán testigos silenciosos para su inmenso poder y su absoluta falta de piedad.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-kind",
        amount: 1,
        lineage: "none",
        kindFlags: ["Totem"],
      },
      {
        condition: "self-per-own-kind",
        amount: 0,
        lineage: "none",
        kindFlags: ["Totem"],
        conditionGate: {
          kind: "own-has-kind-in-play",
          count: 3,
          kindFlags: ["Totem"],
        },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9102,
    torSlug: "gronw_pebyr",
    catalogueName: "gronw pebyr",
  },
} satisfies IMyloCardEntry;
