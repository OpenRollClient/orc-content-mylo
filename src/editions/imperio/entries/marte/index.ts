import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Marte",
    es: "Marte",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Marte es declarado atacante o bloqueador, los jugadores se saltan la Fase de Guerra de Talismanes en este turno.",
  flavorText: "La destrucción y la guerra son su arte.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "combat",
          restrictionFlags: [
            "NoTalismans",
            "NoAllies",
            "NoWeapons",
            "NoTotems",
            "NoActivate",
          ],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "combat",
          restrictionFlags: [
            "NoTalismans",
            "NoAllies",
            "NoWeapons",
            "NoTotems",
            "NoActivate",
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8805,
    torSlug: "marte",
    catalogueName: "marte",
  },
} satisfies IMyloCardEntry;
