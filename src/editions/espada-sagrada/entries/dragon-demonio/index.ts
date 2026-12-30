import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Demon Dragon",
    es: "Dragón Demonio",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 0,
  force: 5,
  printedKeywords: ["Unique", "Fury"],
  abilityFamilies: ["attack-or-block", "protection", "banish", "uniqueness"],
  abilityNotes: [
    "Demon Dragon must attack on entry.",
    "Talismans cannot affect it.",
    "Banish it at the end of its entry turn.",
    "The printing's rules text marks it Unique.",
  ],
  abilityTextEs:
    "Dragón Demonio debe atacar cuando entra en juego. No puede ser afectado por Talismanes. Al final de este turno, destiérralo. Carta única.",
  flavorText:
    "Odio y traición, culpa y dolor, sangre y fuego…estos son los elementos de los cuales nació esta abominación, ni dragón ni demonio, ni bestia ni dios…con una única intención: destruir.",
  rules: {
    combatFlags: ["MustAttack", "RequireDeclaration"],
    protectionFlags: ["ImmuneTalismans"],
    flags: ["AttackOnEntry", "Unique"],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
            zones: ["InPlay"],
          },
          fromZones: ["InPlay"],
        },
      ],
    },
  ],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1294,
    torSlug: "dragon-demonio",
    catalogueName: "dragon demonio",
    unityArtworkId: 418,
  },
} satisfies IMyloCardEntry;
