import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "310",
  name: {
    en: "Furia Irracional",
    es: "Furia Irracional",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: ["Exhume"],
  abilityFamilies: ["modify-force", "attack-or-block", "play-permission", "banish"],
  abilityNotes: [
    "Ra #259. Give a friendly Guerrero Ally two Force and evasion for the turn. Graveyard replay costs one Gold and banishes the spell.",
  ],
  abilityTextEs:
    "Uno de tus Aliados gana 3 a la fuerza y es Indestructible por el resto del juego.",
  flavorText:
    "El Faraón estalló en ira, nadie podría escapar de su hoja, ni de su fuerza. Un hombre puede ser la peor máquina de guerra que la Tierra haya contemplado.",
  rules: { flags: ["Exhume"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            nameWord: "guerrero",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            nameWord: "guerrero",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
    },
  ],
  source: {
    recordId: 9297,
    torSlug: "furia_irracional",
    catalogueName: "furia irracional",
  },
} satisfies IMyloCardEntry;
