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
  behavior: [],
  deferredReason:
    "Requires persisting a chosen card kind on the Totem across turns for subsequent OpponentPlay triggers.",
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
