import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Doce Pruebas",
    es: "Doce Pruebas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Uno de tus Aliados de raza Héroe gana 3 a la fuerza permanentemente. Doce Pruebas no puede ser anulada.",
  flavorText:
    "Las doce pruebas que Heracles realizo para limpiar su alma, nunca hombre alguno habia logrado superar a los dioses.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["Exhume"],
    exhumeWhen: { kind: "min-own-lineage-in-play", count: 2, lineage: "hero" },
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            flags: [],
          },
          duration: "permanent",
        },
        {
          kind: "grant-flags",
          amount: 0,
          duration: "permanent",
          cardFlags: ["Unbanishable"],
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 1569,
    torSlug: "doce-pruebas",
    catalogueName: "doce pruebas",
  },
} satisfies IMyloCardEntry;
