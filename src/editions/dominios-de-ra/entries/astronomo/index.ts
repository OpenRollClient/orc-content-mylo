import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "173",
  name: {
    en: "Astronomo",
    es: "Astronomo",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Astrónomo entra en juego,elige uno de los Tótem en tu Línea de Apoyo. Mientras este Tótem y Astrónomo estén en juego, tu oponente juega con su mano descubierta.",
  flavorText:
    "Las personas que están solas en las montañas durante una medianoche clara como ésta casi pueden palpar el movimiento giratorio de la Tierra hacia el este.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            revealHand: 1,
          },
          duration: "while-source-in-play",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          linkTarget: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1921,
    torSlug: "astronomo",
    catalogueName: "astronomo",
  },
} satisfies IMyloCardEntry;
