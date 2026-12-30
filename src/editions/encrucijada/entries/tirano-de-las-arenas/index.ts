import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "334",
  name: {
    en: "Tirano de las Arenas",
    es: "Tirano de las Arenas",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 3,
  force: 3,
  copyLimit: 50,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Ra #319. No normal copy cap. Cannot be countered. On attack count namesakes on both sides, including this Ally.",
  ],
  abilityTextEs:
    "No puede ser anulado. En respuesta a que sea declarado atacante, puedes pagar 3 Oros para que gane 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "El templo persa fue instalado en las cercanías Nubias, nadie fue capaz de contener la ira del sumo Sacerdote. Ruamen el Fallaz fue su nombre y el fuego, su único amor.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          dynamicAmount: "total-same-name-count",
          duration: "turn",
        },
      ],
    },
  ],
  rules: {
    protectionFlags: ["CannotBeCountered"],
  },
  source: {
    recordId: 9321,
    torSlug: "tirano_de_las_arenas",
    catalogueName: "tirano de las arenas",
  },
} satisfies IMyloCardEntry;
