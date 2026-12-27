import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "259",
  name: {
    en: "Festin Impio",
    es: "Festin Impio",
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
    "Tu oponente destierra las tres cartas superiores de su mazo Castillo. Luego, destierra Festín Impío.",
  flavorText:
    "Los oscuros Sacerdotes persas celebran en nuestras fechas más sagradas, comiendo animales prohibidos,engordando en la época de mostrar piedad. Sé que el destino les mostrará lo alto de su pecado.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 3,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            kindFlags: ["Any"],
          },
          matchZone: "banished",
          missZone: "banished",
        },
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
            zones: ["Graveyard"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Graveyard"],
        },
      ],
    },
  ],
  source: {
    recordId: 9246,
    torSlug: "festin_impio",
    catalogueName: "festin impio",
  },
} satisfies IMyloCardEntry;
