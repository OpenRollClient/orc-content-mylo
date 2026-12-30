import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Djoser",
    es: "Djoser",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Djoser no tiene límite de Armas. Si Djoser porta un Arma, gana 2 a la Fuerza. Las Armas jugadas en Djoser reducen en 1 su Coste.",
  flavorText:
    "¿Miedo? ¿a ti? Imposible... Pequeño, el emperador es el dios en la tierra. Yo soy el príncipio, el fín, soy el hijo de Ra y de la tierra. ¡Que mi espada me de la razón!.",
  rules: {
    flags: ["UnlimitedWeapons"],
    forceModifiers: [
      {
        condition: "self-per-attached-weapon",
        amount: 2,
        lineage: "none",
      },
    ],
    costModifiers: [
      {
        side: "own",
        kindFlags: ["Weapon"],
        lineage: "none",
        amount: -1,
      },
    ],
  },
  behavior: [
    {
      trigger: "other-enters",
      goldCost: 0,
      usesPerTurn: 1,
      triggerFilter: { side: "own", kindFlags: ["Weapon"] },
      operations: [
        {
          kind: "destroy",
          amount: 1,
          select: 1,
          optional: 1,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1774,
    torSlug: "djoser",
    catalogueName: "djoser",
  },
} satisfies IMyloCardEntry;
