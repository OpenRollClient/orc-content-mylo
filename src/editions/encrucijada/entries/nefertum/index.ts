import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "297",
  name: {
    en: "Nefertum",
    es: "Nefertum",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Nefertum salga del juego, cancela una habilidad que afecte a una de tus cartas en juego, por el resto del juego.",
  flavorText:
    "Desprecio la Corona de dios, prefiero a la flor de loto. La poesía del mundo ha atrapado al jovial hijo del universo.",
  behavior: [
    {
      trigger: "leave",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          duration: "permanent",
          select: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            affectsOwn: 1,
            zones: ["AllPlay"],
            kindFlags: ["Any"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9284,
    torSlug: "nefertum",
    catalogueName: "nefertum",
  },
} satisfies IMyloCardEntry;
