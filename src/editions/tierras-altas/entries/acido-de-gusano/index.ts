import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "311",
  name: {
    en: "Ácido de Gusano",
    es: "Ácido de Gusano",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Ácido de Gusano para desterrar un Aliado oponente que porte un Arma.",
  flavorText:
    "El aliento de los monstruos de Lambton puede destruir hasta la mejor armadura.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresWeapon"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9168,
    torSlug: "acido_de_gusano",
    catalogueName: "cido de gusano",
  },
} satisfies IMyloCardEntry;
