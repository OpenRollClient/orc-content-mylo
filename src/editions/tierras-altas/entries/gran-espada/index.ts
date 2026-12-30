import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "321",
  name: {
    en: "Gran Espada",
    es: "Gran Espada",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: ["Daana Relatos. Bearer gains two Force and may choose its blocker on attack."],
  abilityTextEs:
    "Gran Espada sólo puede ser portada por Aliados únicos. El portador de Gran Espada gana 3 a la fuerza.",
  flavorText:
    "Es una hoja doble, hecha para cortar a jinete y montura, pocos fueron sus usuarias, aún menos quienes se salvaron de su filo.",
  rules: { forceModifiers: [{ amount: 2, condition: "bearer", lineage: "none" }] },
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "force-block",
          amount: 1,
          select: 1,
          optional: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9178,
    torSlug: "gran_espada",
    catalogueName: "gran espada",
  },
} satisfies IMyloCardEntry;
