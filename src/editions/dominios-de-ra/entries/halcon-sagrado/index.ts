import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Halcon Sagrado",
    es: "Halcon Sagrado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Uno de tus Aliados es Imbloqueable y un Aliado oponente no puede ser declarado bloqueador por este turno.",
  flavorText:
    "Vuela Horus, toca el cielo y pide aliados en tu sagrada lucha contra la oscuridad del malvado Seth.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          duration: "turn",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["Unblockable"],
        },
        {
          kind: "grant-flags",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          protectionFlags: ["CannotBlock"],
        },
      ],
    },
  ],
  source: {
    recordId: 1952,
    torSlug: "halcon-sagrado",
    catalogueName: "halcon sagrado",
  },
} satisfies IMyloCardEntry;
