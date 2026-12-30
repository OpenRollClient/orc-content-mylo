import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "065",
  name: {
    en: "Gae Bolga",
    es: "Gae Bolga",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "weapon-attachment", "attack-or-block"],
  abilityNotes: [
    "Daana Anniversary. Equip a Defender. Two Force and unblockable with standard capacity.",
  ],
  abilityTextEs:
    "Gae Bolga sólo puede ser portada por Cuchulain. Su portador gana 2 a la fuerza y puede portar 1 Arma extra.",
  flavorText:
    "El arma de Cuchulain, una vez que atraviesa a un enemigo destroza hasta su sistema nervioso.",
  rules: {
    flags: ["BearerUnblockable"],
    forceModifiers: [{ amount: 2, condition: "bearer", lineage: "none" }],
    equipGate: { lineage: "defender" },
  },
  source: {
    recordId: 8922,
    torSlug: "gae_bolga",
    catalogueName: "gae bolga",
  },
} satisfies IMyloCardEntry;
