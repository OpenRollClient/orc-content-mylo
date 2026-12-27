import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "328",
  name: {
    en: "Cleopatra Berenis",
    es: "Cleopatra Berenis",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 5,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando entra en juego cambia su fuerza por la de un Aliado en juego por el resto del juego.",
  flavorText:
    "Gobernó un año después de su padre, pero fue obligada a casarse con el hombre que habría de asesinarla.",
  behavior: [],
  deferredReason:
    "Requires SetForce(SelfOnly) to read the chosen Ally TargetForce rather than the loop target own Force.",
  source: {
    recordId: 9315,
    torSlug: "cleopatra_berenis",
    catalogueName: "cleopatra berenis",
  },
} satisfies IMyloCardEntry;
