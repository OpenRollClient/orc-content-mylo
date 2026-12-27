import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Bardo",
    es: "Bardo",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Bardo sea declarado atacante, un Aliado oponente pierde 1 a la fuerza.",
  flavorText: "Serán sus poemas los que salven nuestra cultura.",
  behavior: [],
  deferredReason:
    "Needs interactive single-target selection during Trigger.Attack; ModifyTurnForce(Single) requires upfront target.",
  source: {
    recordId: 9041,
    torSlug: "bardo",
    catalogueName: "bardo",
  },
} satisfies IMyloCardEntry;
