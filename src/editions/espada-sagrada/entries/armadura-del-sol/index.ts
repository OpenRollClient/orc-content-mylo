import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Sun Armor",
    es: "Armadura del Sol",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force"],
  abilityNotes: [
    "Each Talisman played during the Talisman war adds 1 Force to the bearer through turn end.",
  ],
  abilityTextEs:
    "Por cada Talismán jugado en guerra de Talismanes, el portador de La Armadura del Sol gana + 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Creada cuando el sol y la luna eran niños, poderosa armadura teñida con la sangre de mil enemigos.",
  behavior: [
    {
      trigger: "talisman-response",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
        },
      ],
    },
  ],
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1348,
    torSlug: "armadura-del-sol",
    catalogueName: "armadura del sol",
    unityArtworkId: 472,
  },
} satisfies IMyloCardEntry;
