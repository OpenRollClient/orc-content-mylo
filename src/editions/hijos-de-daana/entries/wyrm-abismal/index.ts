import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Wyrm Abismal",
    es: "Wyrm Abismal",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Wyrm Abismal esté en juego, en respuesta a que uno de tus Aliados de raza Sombra sea destruido, tu oponente debe destruir uno de sus Aliados a su elección.",
  flavorText:
    "Sus llamas arderán por la eternidad, el padre de todos los dragones piensa en una sola cosa: ¡venganza!.",
  behavior: [],
  deferredReason:
    "Trigger.OtherDestroyed is supported, but Operation.Destroy cannot open a mandatory opponent-chosen SelectCards destruction without an upfront targetId.",
  source: {
    recordId: 8874,
    torSlug: "wyrm_abismal",
    catalogueName: "wyrm abismal",
  },
} satisfies IMyloCardEntry;
