import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "165",
  name: {
    en: "Medjay",
    es: "Medjay",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: ["Unblockable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Medjay es Imbloqueable. Si uno de tus Aliados de raza Faraón es destruido, debes destruir a Medjay.",
  flavorText:
    "Nadie puede vencernos, sólo los guerreros de Dios podemos proteger fielmente al faraón... Incluso después de muerto, debemos serle fieles.",
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [
    {
      trigger: "other-destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
        },
      ],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
        lineage: "pharaoh",
      },
    },
  ],
  source: {
    recordId: 1913,
    torSlug: "medjay",
    catalogueName: "medjay",
  },
} satisfies IMyloCardEntry;
