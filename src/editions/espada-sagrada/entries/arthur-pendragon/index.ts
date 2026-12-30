import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "King Arthur Pendragon",
    es: "Rey Arturo Pendragón",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "modify-force", "mill", "search"],
  abilityNotes: [
    "Leyendas PB 4.0 #071. Other friendly Knights gain 2 Force. Optional free recovery on entry. Rival loses two cards at each regroup.",
  ],
  abilityTextEs:
    "Solo puedes tener en juego a un Rey Arturo Pendragón. Mientras esté en juego, tus Caballeros ganan + 1 a la fuerza y tu oponente bota 2 cartas en cada fase de agrupación. En respuesta a que sea destruido, puedes descartar 2 para salvarlo.",
  flavorText: "Un rey, una espada, una corona y el destino de la humanidad sobre sus hombros.",
  rules: {
    flags: ["Unique"],
    forceModifiers: [{ condition: "other-own-lineage", amount: 2, lineage: "knight" }],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          fromZones: ["Graveyard"],
          placement: "free-play",
          invokeTrigger: "enter",
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally", "Weapon"],
            zones: ["Graveyard"],
            maxCost: 2,
          },
        },
      ],
    },
    { trigger: "each-regroup", goldCost: 0, operations: [{ kind: "mill-opponent", amount: 2 }] },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1277,
    torSlug: "rey-arturo-pendragon",
    catalogueName: "rey arturo pendragon",
    unityArtworkId: 401,
  },
} satisfies IMyloCardEntry;
