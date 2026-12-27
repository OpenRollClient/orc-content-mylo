import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Sir Thomas",
    es: "Sir Thomas",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "When declared as attacker, Thomas gains 2 Force through turn end.",
  ],
  abilityTextEs:
    "Cuando Sir Thomas es declarado atacante, gana + 2 a la fuerza hasta el final del turno.",
  flavorText:
    "El rebelde mira su camino, se da cuenta que el camino le depara aún más soledad.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
        },
      ],
    },
  ],
  source: {
    recordId: 1431,
    torSlug: "sir-thomas",
    catalogueName: "sir thomas",
    unityArtworkId: 555,
  },
} satisfies IMyloCardEntry;
