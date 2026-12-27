import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Sir Bedivere",
    es: "Sir Bedivere",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [
    "choose-mode-or-name",
    "play-permission",
    "temporary-control",
  ],
  abilityNotes: [
    "During your vigil while Bedivere is in play, once per turn optionally name an Ally.",
    "If the opponent has the named Ally in hand, play it to your defense line without payment and control it for the game.",
  ],
  abilityTextEs:
    "Mientras Sir Bedivere esté en juego, en tu fase de vigilia y una vez por turno, puedes nombrar un Aliado, si tu oponente lo tiene en su mano, lo bajas a tu línea de defensa sin pagar su coste. Se considera uno de tus Aliados hasta el final del juego.",
  flavorText:
    "El manco caballero se prepara la batalla, sin saber si volverá a ver el amanecer.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 0,
          chooseKind: "choose-card-name",
        },
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["MatchChosenName"],
            zones: ["Hand"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Hand"],
          toZone: "defense",
          placement: "free-play",
          minCount: 1,
          maxCount: 1,
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1290,
    torSlug: "sir-bedivere",
    catalogueName: "sir bedivere",
    unityArtworkId: 414,
  },
} satisfies IMyloCardEntry;
