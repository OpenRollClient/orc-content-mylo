import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Dagi",
    es: "Dagi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Dagi entra en juego, nombra un Aliado en juego. Mientras Dagi esté en tu Línea de Defensa, el Aliado nombrado es Indestructible.",
  flavorText:
    "Mi nombre significa poder. No dudes que estoy dispuesto a demostrarte porque los sacerdotes me bautizaron así.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "while-source-in-play",
          sourceZones: ["Defense"],
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 1849,
    torSlug: "dagi",
    catalogueName: "dagi",
  },
} satisfies IMyloCardEntry;
