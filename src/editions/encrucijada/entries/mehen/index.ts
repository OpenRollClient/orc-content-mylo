import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "341",
  name: {
    en: "Mehen",
    es: "Mehen",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Ra #290. Destroy one Ally with at most two Force on entry if available."],
  abilityTextEs:
    "Si Mehen es anulado o afectado por una habilidad en respuesta, tu oponente debe destruir uno de sus Aliados.",
  flavorText:
    "Te destruiré si intentas entrar en este bote sin ser invitado, soy el protector de Ra, y nadie me ha derrotado jamás.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          maxTargetForce: 2,
          target: { side: "any", area: "single", lineage: "none", flags: [], kindFlags: ["Ally"] },
        },
      ],
    },
  ],
  source: {
    recordId: 9328,
    torSlug: "mehen",
    catalogueName: "mehen",
  },
} satisfies IMyloCardEntry;
