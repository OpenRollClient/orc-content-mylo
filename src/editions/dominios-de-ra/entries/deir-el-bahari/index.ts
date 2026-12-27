import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Deir El-Bahari",
    es: "Deir El-Bahari",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado que no pueda ser declarado atacante sea destruido o desterrado, puedes destruir Deir el-Bahari par a prevenirlo.",
  flavorText:
    "La poderosa piedra se levanta como un elefante a los pies de una montaña. Ni el mismo Osiris tiene un palacio tan ostentoso.",
  behavior: [],
  deferredReason:
    "Requires filtering Destruction/Banish prevention specifically to Allies that cannot be declared attackers.",
  source: {
    recordId: 1891,
    torSlug: "deir-el-bahari",
    catalogueName: "deir el-bahari",
  },
} satisfies IMyloCardEntry;
