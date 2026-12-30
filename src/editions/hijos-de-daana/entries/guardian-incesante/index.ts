import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "193",
  name: {
    en: "Guardian Incesante",
    es: "Guardian Incesante",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "LPB4-311. Privately sample two rival hand cards and send one to the bottom of their Castle.",
  ],
  abilityTextEs: "Puedes ver dos cartas de la Mano de tu oponente al azar.",
  flavorText:
    "Con este conjuro tus secretos nunca serán violados, y lo que debe estar en la sombra se quedará ahí.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          inspectOnly: 1,
          random: 1,
          amount: 2,
          fromZones: ["Hand"],
          target: { side: "opposing", area: "all", flags: [], lineage: "none" },
        },
        {
          kind: "move-card",
          select: 1,
          amount: 1,
          minCount: 1,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
            revealedOnly: 1,
          },
          fromZones: ["Hand"],
          toZone: "castle",
          placement: "castle-bottom",
        },
      ],
    },
  ],
  source: {
    recordId: 9050,
    torSlug: "guardian_incesante",
    catalogueName: "guardian incesante",
  },
} satisfies IMyloCardEntry;
