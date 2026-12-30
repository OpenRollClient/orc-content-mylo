import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Acero",
    es: "Acero",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [
    "Ra #225. Gain one Force for each Totem in play. Two friendly Totems grant evasion.",
  ],
  abilityTextEs:
    "Si tienes a Seth en juego, Acero gana 2 a la fuerza por cada Aliado oponente de fuerza 3 o más.",
  flavorText:
    "Soy un asesino, Es cierto, no lo negaré. Pero no puedes obviar mi existencia, ¿o serás tú quien saque al corrupto monarca cuando llegue el turno?",
  rules: {
    forceModifiers: [
      { condition: "self-per-own-kind", amount: 1, lineage: "none", kindFlags: ["Totem"] },
      { condition: "self-per-opposing-kind", amount: 1, lineage: "none", kindFlags: ["Totem"] },
      {
        condition: "self-per-own-kind",
        amount: 0,
        lineage: "none",
        kindFlags: ["Totem"],
        conditionGate: { kind: "own-has-kind-in-play", count: 2, kindFlags: ["Totem"] },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  source: {
    recordId: 1855,
    torSlug: "acero",
    catalogueName: "acero",
  },
} satisfies IMyloCardEntry;
