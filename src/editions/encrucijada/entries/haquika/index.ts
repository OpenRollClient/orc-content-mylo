import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "244",
  name: {
    en: "Haquika",
    es: "Haquika",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: ["Indestructible"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Indestructible. Cuando Haquita entra en juego, puedes elegir un Aliado oponente y ponerlo en tu Línea de Defensa. Si Haquika sale del juego, el Aliado vuelve a la Línea de Defensa oponente.",
  flavorText:
    "Nadie será más bella, más dulce, ni más traicionada... Sí hermana mía, nadie ha de ver el rostro de la hermosa Haquika, no mientras Amón esté en el cielo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          select: 1,
          optional: 1,
          duration: "while-source-in-play",
          toZone: "defense",
          returnZone: "defense",
        },
      ],
    },
  ],
  rules: {
    flags: ["Indestructible"],
  },
  source: {
    recordId: 9231,
    torSlug: "haquika",
    catalogueName: "haquika",
  },
} satisfies IMyloCardEntry;
