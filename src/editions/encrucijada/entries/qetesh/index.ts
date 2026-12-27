import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "295",
  name: {
    en: "Qetesh",
    es: "Qetesh",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno en que Qetesh entra en juego, los Aliados en juego no pueden ser afectados por habilidades de cartas oponentes.",
  flavorText:
    "La hermosa diosa de la belleza esconde su sonrisa de quien no la merece, muchos han cruzado desiertos para contemplar el rostro de la perfección.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["ImmuneOpposingEffects"],
        },
      ],
    },
  ],
  source: {
    recordId: 9282,
    torSlug: "qetesh",
    catalogueName: "qetesh",
  },
} satisfies IMyloCardEntry;
