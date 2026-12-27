import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "011",
  name: {
    en: "Neron",
    es: "Neron",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 6,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Nerón entra en juego debes destruir todos tus Oros y tu oponente debe botar 6 cartas.",
  flavorText:
    "¿Puede un hombre quemar su ciudad por no soportar su olor? Pues el desquiciado tirano tiene la respuesta a esa pregunta.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
        },
        {
          kind: "mill-opponent",
          amount: 6,
        },
      ],
    },
  ],
  source: {
    recordId: 8804,
    torSlug: "neron",
    catalogueName: "neron",
  },
} satisfies IMyloCardEntry;
