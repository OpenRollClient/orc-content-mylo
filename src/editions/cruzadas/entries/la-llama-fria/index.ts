import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "La Llama Fria",
    es: "La Llama Fria",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, busca un aliado en tu Mazo Castillo y pónlo en tu Línea de Defensa.",
  flavorText: "La Secta secreta reúne a los mejores ocultistas de la época.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          fromZones: ["Castle"],
          toZone: "defense",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 8743,
    torSlug: "la_llama_fria",
    catalogueName: "la llama fria",
  },
} satisfies IMyloCardEntry;
