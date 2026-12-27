import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Demonio de Tara",
    es: "Demonio de Tara",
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
    "Mientras Demonio de Tara esté en juego, si tu oponente tiene Aliados de raza Héroe o Defensor en juego, debe declararlos atacantes y pierden 2 a la fuerza hasta la Fase Final. Tu oponente puede cancelar esta habilidad pagando 3 Oros en su Fase de Vigilia.",
  flavorText: "Sobre su acantilado espera a su presa favorita: los héroes.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          duration: "turn",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
      activator: "opposing",
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  rules: {
    auras: [
      {
        side: "opposing",
        kindFlags: ["Ally"],
        lineageFlags: ["Hero", "Defender"],
        combatFlags: ["MustAttack"],
        forceDelta: -2,
        condition: {
          kind: "opponent-turn",
        },
      },
    ],
  },
  source: {
    recordId: 8875,
    torSlug: "demonio_de_tara",
    catalogueName: "demonio de tara",
  },
} satisfies IMyloCardEntry;
