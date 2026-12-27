import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "The Eternal Circle",
    es: "El Círculo Eterno",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "destroy"],
  abilityNotes: [
    "While in play, make all non-Gold cards Unique.",
    "On entry, each player who has duplicate copies of a non-Gold card in play keeps one and destroys the other copies.",
  ],
  abilityTextEs:
    "Mientras esté en juego, todas las cartas se consideran Carta Única. Cuando El Círculo Eterno entra en juego y si algún jugador tiene 2 o más copias de una carta, debe dejar sólo una en juego y las demás destruirlas. Este Tótem no afecta cartas oro.",
  flavorText:
    "En él se oyen todas las voces del pasado, si decides entrar guarda tus lágrimas, los espíritus ya tienen suficiente.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "any",
            area: "all",
            flags: ["AnyNonGold"],
            lineage: "none",
            kindFlags: ["AnyNonGold"],
          },
          copiesToKeep: 1,
        },
      ],
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: ["Unique"],
  },
  rules: {
    auras: [
      {
        side: "any",
        kindFlags: ["AnyNonGold"],
        uniqueInPlay: 1,
        cardFlags: ["Unique"],
      },
    ],
  },
  source: {
    recordId: 1342,
    torSlug: "el-circulo-eterno",
    catalogueName: "el circulo eterno",
    unityArtworkId: 466,
  },
} satisfies IMyloCardEntry;
