import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "294",
  name: {
    en: "Adolfo",
    es: "Adolfo",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Adolfo sea bloqueado, gana 2 a la fuerza y no puede ser afectado por Talismanes hasta la Fase Final.",
  flavorText:
    "Mi nombre significa peleador, mientras yo siga vivo, apoyaré a mi pueblo. Nadie pisará las esperanzas de los inocentes. Lo juro por Horus, que está en el infinito.",
  behavior: [
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          duration: "turn",
          protectionFlags: ["ImmuneTalismans"],
        },
      ],
    },
  ],
  source: {
    recordId: 9281,
    torSlug: "adolfo",
    catalogueName: "adolfo",
  },
} satisfies IMyloCardEntry;
