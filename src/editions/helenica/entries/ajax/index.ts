import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "151",
  name: {
    en: "Ajax",
    es: "Ajax",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ajáx entra en juego, puedes barajar un Aliado de raza Héroe en juego.",
  flavorText:
    "Ni el cielo protegerá a los héroes en guerra, hermano contra hermano, sangre contra sangre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "hero",
            flags: [],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1663,
    torSlug: "ajax",
    catalogueName: "ajax",
  },
} satisfies IMyloCardEntry;
