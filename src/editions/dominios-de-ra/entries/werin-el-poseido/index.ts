import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "033",
  name: {
    en: "Werin el Poseido",
    es: "Werin el Poseido",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["protection", "search", "move-or-reorder"],
  abilityNotes: [
    "Leyendas PB 4.0. Protected against opposing Ally abilities in play. On leaving play you may find a Talisman in your Castle.",
  ],
  abilityTextEs:
    "Werin el Poseído no puede ser afectado por Habilidades de Aliados oponentes. En respuesta a que Werin el poseído sea destruido, puedes buscar un Talismán en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Seth se llevó mi alma, en su lugar puso venganza. Cobraré la muerte de mi padre, ahora nadie estará a salvo de mi brazo vengador.",
  rules: {
    protectionFlags: ["ImmuneOpposingAllies"],
  },
  behavior: [
    {
      trigger: "leave",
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
            zones: ["Castle"],
            kindFlags: ["Talisman"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1781,
    torSlug: "werin-el-poseido",
    catalogueName: "werin el poseido",
  },
} satisfies IMyloCardEntry;
