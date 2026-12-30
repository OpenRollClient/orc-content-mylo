import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Kepreth",
    es: "Kepreth",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "restrict-actions", "banish"],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Kepreth. En respuesta a que Kepreth sea destruido, puedes nombrar 2 cartas para que tu oponente no pueda jugarlas en el próximo turno. Esta carta no afecta Oros.",
  flavorText:
    "Un dios que renace, y como tal, una deidad presente sobre los muros de las tumbas, en analogía con el renacimiento del difunto en el Más Allá.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        { kind: "choose-mode", chooseKind: "choose-card-name", amount: 1, publicNamePool: [] },
        {
          kind: "apply-aura",
          amount: 0,
          aura: { side: "opposing", denyPlays: 1 },
          useName: 1,
          duration: "until-next-turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          optional: 1,
          minCount: 0,
          maxCount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Graveyard"],
            kindFlags: ["Any"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1826,
    torSlug: "kepreth",
    catalogueName: "kepreth",
  },
} satisfies IMyloCardEntry;
