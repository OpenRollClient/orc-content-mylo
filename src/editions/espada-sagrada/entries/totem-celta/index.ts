import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "207",
  name: {
    en: "Celtic Totem",
    es: "Tótem Celta",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "mill"],
  abilityNotes: [
    "On entry, name a card kind.",
    "While the Totem remains in play, mill 2 from the opposing Castle whenever the opponent plays a card of that kind.",
  ],
  abilityTextEs:
    "Cuando el Tótem Celta entre en juego, nombra un tipo de carta. Mientras esté en juego, siempre que tu oponente juegue ese tipo, debe botar 2 cartas.",
  flavorText:
    "Puedes olvidar muchas cosas, pero jamás olvides el pasado de tu sangre.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-kind",
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            millOnPlay: 2,
          },
          duration: "while-source-in-play",
          useKind: 1,
        },
      ],
    },
  ],
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1483,
    torSlug: "totem-celta",
    catalogueName: "totem celta",
    unityArtworkId: 607,
  },
} satisfies IMyloCardEntry;
