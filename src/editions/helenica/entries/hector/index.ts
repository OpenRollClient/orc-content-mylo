import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Hector",
    es: "Hector",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: ["Leyendas PB 4.0 p. 35. Count all Allies on both sides for Force. Three friendly Heroes make Hector unblockable."],
  abilityTextEs:
    "Héctor gana 1 a la fuerza por cada Aliado de raza Héroe que tengas en juego. Y si Aquiles está en juego, no puede recibir modificadores de fuerza.",
  flavorText:
    "El héroe troyano tenía el valor de mil hombres, pero esto no sería suficiente para detener al poderoso Aquiles.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "none",
      },
      {
        condition: "self-per-opposing-ally",
        amount: 1,
        lineage: "none",
      },
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: { kind: "has-own-lineage-count", lineage: "hero", count: 3 },
        grantedCardFlags: ["Unblockable"],
      },
    ],
  },
  source: {
    recordId: 1607,
    torSlug: "hector",
    catalogueName: "hector",
  },
} satisfies IMyloCardEntry;
