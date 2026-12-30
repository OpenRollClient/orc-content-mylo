import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Mandoble de Seth",
    es: "Mandoble de Seth",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "mill", "modify-force"],
  abilityNotes: ["Ra Anniversary. Any bearer gains two Force and mills three on attack."],
  abilityTextEs:
    "El portador de Mandole de Seth gana 2 a la fuerza. Si es portada por Seth, cada vez que sea declarado atacante, tu oponente debe botar 3 cartas.",
  flavorText:
    "Mi hoja envenena esta tierra, soy el señor de la noche, el amo de estas tierras, la guerra separará a los hermanos y la sangre me hará más fuerte.",
  rules: {
    forceModifiers: [
      {
        amount: 2,
        condition: "bearer",
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  source: {
    recordId: 1809,
    torSlug: "mandoble-de-seth",
    catalogueName: "mandoble de seth",
  },
} satisfies IMyloCardEntry;
