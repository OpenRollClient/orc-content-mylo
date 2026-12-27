import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "260",
  name: {
    en: "Aullido de Furia",
    es: "Aullido de Furia",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. Aullido de Furia no puede ser anulado. Tus Aliados pierden su raza, su habilidad y ganan 3 a la fuerza hasta la Fase Final.",
  flavorText:
    "¿Escuchaste eso, dulce Ptolomeo? Este país tiene muchos secretos, y no todos son lo suficientemente fuertes como para resistir el llamado de la furia infernal.",
  rules: {
    protectionFlags: ["CannotBeCountered"],
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "change-kind-or-lineage",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          newLineage: "none",
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
        {
          kind: "modify-turn-force",
          amount: 3,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9247,
    torSlug: "aullido_de_furia",
    catalogueName: "aullido de furia",
  },
} satisfies IMyloCardEntry;
