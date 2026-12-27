import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Carreras de Carman",
    es: "Carreras de Carman",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un Aliado gana 3 a la fuerza y es Imbloqueable hasta la Fase Final. Si no es destruido debe ser desterrado.",
  flavorText:
    "Las doncellas corren representando a su pueblo, bellas amazonas, portadoras del secreto de la vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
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
          cardFlags: ["Unblockable"],
          duration: "turn",
        },
        {
          kind: "banish",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8984,
    torSlug: "carreras_de_carman",
    catalogueName: "carreras de carman",
  },
} satisfies IMyloCardEntry;
