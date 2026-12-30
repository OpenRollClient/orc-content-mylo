import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Excalibur",
    es: "Excalibur",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "discard"],
  abilityNotes: [
    "Any bearer gains three Force. Once each turn discard a card and grant a friendly Ally its cost in Force this turn.",
  ],
  abilityTextEs:
    "Sólo puede ser portada por Rey Arturo Pendragón. Gana + 3 a la fuerza. En tu fase de vigilia y una vez por turno, puedes descartar 1 para que gane un bono de fuerza igual al coste en oro de la carta descartada.",
  flavorText:
    "Ella, nacida en Avalon, ella creada para el único rey. Ella…y sólo ella elegirá al rey de Inglaterra.",
  rules: { forceModifiers: [{ condition: "bearer", amount: 3, lineage: "none" }] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: {
        kind: "min-zone-count",
        side: "own",
        zones: ["Hand"],
        kindFlags: ["Any"],
        count: 1,
      },
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          voluntary: 1,
          target: { side: "own", area: "all", flags: [], lineage: "none" },
        },
        {
          kind: "modify-turn-force",
          amount: 1,
          dynamicAmount: "selected-cost",
          target: { side: "own", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1343,
    torSlug: "excalibur",
    catalogueName: "excalibur",
    unityArtworkId: 467,
  },
} satisfies IMyloCardEntry;
