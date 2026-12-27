import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "214",
  name: {
    en: "Totem de Equidna",
    es: "Totem de Equidna",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Tótem de Equidna está en juego, todas las Armas y demás Tótem pierden su habilidad.",
  flavorText:
    "Siente mi sed de poder, siente mi oscuro deseo, siente mi aliento corruptor…cae, cae, jamás volverás a levantarte.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["ExcludeSelf"],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
          duration: "while-source-in-play",
        },
      ],
    },
    {
      trigger: "other-enters",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            zones: ["Support", "Attached"],
            kindFlags: ["Weapon", "Totem"],
          },
          duration: "while-source-in-play",
        },
      ],
      triggerFilter: {
        kindFlags: ["Weapon", "Totem"],
      },
    },
  ],
  source: {
    recordId: 1726,
    torSlug: "totem-de-equidna",
    catalogueName: "totem de equidna",
  },
} satisfies IMyloCardEntry;
