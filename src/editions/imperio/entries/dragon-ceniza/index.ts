import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Dragon Ceniza",
    es: "Dragon Ceniza",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 3,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Dragón Ceniza no puede ser declarado atacante. En respuesta a declararlo bloqueador, Dragón Ceniza tiene fuerza igual al Aliado que bloquee.",
  flavorText:
    "Más allá de los Alpes, una criatura espera por un enemigo digno de su poder.",
  behavior: [],
  deferredReason:
    "BlockOnly is supported, but Trigger.Block does not pass the blocked attacker as target or expose a BlockedAttackerForce dynamic amount to set Force equal to the blocked Ally.",
  source: {
    recordId: 8801,
    torSlug: "dragon_ceniza",
    catalogueName: "dragon ceniza",
  },
} satisfies IMyloCardEntry;
