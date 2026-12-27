import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Belerofonte",
    es: "Belerofonte",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Belerofonte entra en juego, tu oponente debe elegir uno de sus Tótem y destruirlo.",
  flavorText:
    "Acabó con Quimera gracias a su maravillosa lanza cubierta de plomo.",
  behavior: [],
  deferredReason:
    "Requires a mandatory opponent-chosen Totem destruction edict not supported by Operation.Destroy or OpponentChoice.",
  source: {
    recordId: 1610,
    torSlug: "belerofonte",
    catalogueName: "belerofonte",
  },
} satisfies IMyloCardEntry;
