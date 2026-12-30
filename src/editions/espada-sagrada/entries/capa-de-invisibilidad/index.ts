import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "052",
  name: {
    en: "Cloak of Invisibility",
    es: "Capa de Invisibilidad",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["move-or-reorder"],
  abilityNotes: [
    "After an opposing card enters play, its owner shuffles it into their Castle. Entry abilities still resolve.",
    "Exclude Gold.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente baje una carta, ésta es barajada en su mazo castillo. Esta habilidad no afecta a los oros.",
  flavorText:
    '"¿Invisibilidad? Eso es imposible". Últimas palabras de muchos generales incrédulos.',
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          binding: "pending-card",
          fromZones: ["InPlay"],
          target: {
            side: "opposing",
            area: "single",
            kindFlags: ["AnyNonGold"],
            lineage: "none",
            flags: [],
            zones: ["InPlay"],
          },
          amount: 1,
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      responseTriggers: ["card-entered"],
      triggerFilter: {
        side: "opposing",
        kindFlags: ["AnyNonGold"],
      },
    },
  ],
  source: {
    recordId: 1328,
    torSlug: "capa-de-invisibilidad",
    catalogueName: "capa de invisibilidad",
    unityArtworkId: 452,
  },
} satisfies IMyloCardEntry;
