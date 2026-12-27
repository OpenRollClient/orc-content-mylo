import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "023",
  name: {
    en: "Kefren",
    es: "Kefren",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Kefrén entra en juego, nombra uno de tus Aliados. Ese Aliado no puede salir del juego mientras Kefrén esté en tu Línea de Defensa.",
  flavorText:
    "Viejo monarca, tú legado llegará hasa un futuro tan lejano como el cosmos o el reino de las estrellas. Algunos hombres han sido armados a cambiar lo que entendemos por humanidad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "while-source-in-play",
          sourceZones: ["Defense"],
          protectionFlags: ["CannotLeavePlay"],
        },
      ],
    },
  ],
  source: {
    recordId: 1771,
    torSlug: "kefren",
    catalogueName: "kefren",
  },
} satisfies IMyloCardEntry;
