import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Neftis",
    es: "Neftis",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente puedes agrupar a Neftis. Si es el único Aliado declarado bloqueador duplica su fuerza.",
  flavorText:
    "Defensora solitaria, habitante de las fronteras más lejanas. Siempre has estado sola, triste viajera, encontrarás tu destino cuando regreses donde perteneces y seas reconocida como lo que eres: La Señora del Hogar.",
  behavior: [
    {
      trigger: "end-turn",
      condition: { kind: "source-attacking" },
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: ["SelfOnly"],
            lineage: "none",
          },
        },
      ],
      optional: 1,
    },
  ],
  rules: {
    combat: {
      forceMultiplier: 2,
      onlyBlocker: 1,
    },
  },
  source: {
    recordId: 1823,
    torSlug: "neftis",
    catalogueName: "neftis",
  },
} satisfies IMyloCardEntry;
