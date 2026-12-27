import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Demonio del Viento",
    es: "Demonio del Viento",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Demonio del Viento puede portar más de un Arma; si lo hace no puede ser declarado bloqueador.",
  flavorText:
    "Poderoso señor del caos y la destrucción, debe su nacimiento al mismo Balor y a la Lanza de la Victoria.",
  rules: {
    flags: ["UnlimitedWeapons"],
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "has-attached-weapon",
          count: 2,
        },
        grantedProtectionFlags: ["CannotBlock"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8953,
    torSlug: "demonio_del_viento",
    catalogueName: "demonio del viento",
  },
} satisfies IMyloCardEntry;
