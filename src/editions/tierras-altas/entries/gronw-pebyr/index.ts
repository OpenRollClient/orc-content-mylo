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
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [
    "Leyendas PB 4.0. Each Totem in play adds one Force. A friendly Totem grants immediate attacks and evasion.",
  ],
  abilityTextEs:
    "Gronw Pebyr gana 1 a la fuerza por cada Tótem que tengas en juego. Si tienes 3 o más Tótem en juego, es Imbloqueable.",
  flavorText:
    "Un siniestro ser esconde sus secretos, las profundas cavernas montañosas serán testigos silenciosos para su inmenso poder y su absoluta falta de piedad.",
  rules: {
    forceModifiers: [
      { condition: "self-per-opposing-kind", amount: 1, lineage: "none", kindFlags: ["Totem"] },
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
          count: 1,
          kindFlags: ["Totem"],
        },
        grantedCardFlags: ["Unblockable", "AttackOnEntry"],
      },
    ],
  },
  source: {
    recordId: 9102,
    torSlug: "gronw_pebyr",
    catalogueName: "gronw pebyr",
  },
} satisfies IMyloCardEntry;
