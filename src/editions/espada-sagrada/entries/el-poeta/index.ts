import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "The Poet",
    es: "El Poeta",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "restrict-actions"],
  abilityNotes: [
    "On entry, name a card.",
    "Prevent plays of the named card while the Poet remains in play.",
  ],
  abilityTextEs:
    "Cuando entra en juego, nombra una carta para que no pueda ser jugada mientras El Poeta esté en juego.",
  flavorText:
    "Regalemos un recuerdo para aquel que fue creado en el misterio del silencio.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          chooseKind: "choose-card-name",
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "any",
            denyPlays: 1,
          },
          duration: "while-source-in-play",
          useName: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1313,
    torSlug: "el-poeta",
    catalogueName: "el poeta",
    unityArtworkId: 437,
  },
} satisfies IMyloCardEntry;
