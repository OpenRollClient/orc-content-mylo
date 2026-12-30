import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Medjay the Warrior",
    es: "Guerrero Medjay",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "mill"],
  abilityNotes: [],
  abilityTextEs:
    "Medjay es Imbloqueable. Si uno de tus Aliados de raza Faraón es destruido, debes destruir a Medjay.",
  flavorText:
    "Nadie puede vencernos, sólo los guerreros de Dios podemos proteger fielmente al faraón... Incluso después de muerto, debemos serle fieles.",
  rules: {
    flags: ["Unblockable"],
    cardNameKey: "guerrero-medjay",
  },
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        { kind: "mill-self", amount: 1 },
        { kind: "mill-opponent", amount: 1 },
      ],
    },
  ],
  source: {
    recordId: 1913,
    torSlug: "medjay",
    catalogueName: "medjay",
  },
} satisfies IMyloCardEntry;
