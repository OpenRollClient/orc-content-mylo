import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Elf Lord",
    es: "Lord Elfo",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Gain 1 Force per Faerie you control in play."],
  abilityTextEs: "Gana + 1 a la fuerza, por cada Faerie que tengas en juego.",
  flavorText:
    "Invitados por Arturo muchas criaturas se sienten seguras en Camelot, es así como muchos Elfos han decidido seguir el código de caballería.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "faerie",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1377,
    torSlug: "lord-elfo",
    catalogueName: "lord elfo",
    unityArtworkId: 501,
  },
} satisfies IMyloCardEntry;
