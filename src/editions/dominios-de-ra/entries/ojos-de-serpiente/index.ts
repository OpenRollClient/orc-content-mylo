import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Ojos de Serpiente",
    es: "Ojos de Serpiente",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Ojos de Serpiente para que un Tótem oponente pierda su Habilidad por el resto del juego.",
  flavorText:
    "La visión de Seth inunda a sus sacerdotes y sus obras. La oscuridad dominaría los templos del desierto.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 1804,
    torSlug: "ojos-de-serpiente",
    catalogueName: "ojos de serpiente",
  },
} satisfies IMyloCardEntry;
