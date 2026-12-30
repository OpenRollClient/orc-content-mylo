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
  printedKeywords: ["Unblockable"],
  abilityFamilies: ["attack-or-block", "modify-force"],
  abilityNotes: [
    "LBPB25-18. Unblockable. Require an opposing attack if possible. All-Shadow formations weaken rival Allies by two Force.",
  ],
  abilityTextEs:
    "Mientras Demonio de Tara esté en juego, si tu oponente tiene Aliados de raza Héroe o Defensor en juego, debe declararlos atacantes y pierden 2 a la fuerza hasta la Fase Final. Tu oponente puede cancelar esta habilidad pagando 3 Oros en su Fase de Vigilia.",
  flavorText: "Sobre su acantilado espera a su presa favorita: los héroes.",
  rules: {
    flags: ["Unblockable"],
    auras: [
      { side: "opposing", kindFlags: ["Ally"], combatFlags: ["MustAttack"] },
      {
        side: "opposing",
        kindFlags: ["Ally"],
        forceDelta: -2,
        condition: { kind: "all-allies-match", side: "own", lineage: "shadow", count: 1 },
      },
    ],
  },
  source: {
    recordId: 8875,
    torSlug: "demonio_de_tara",
    catalogueName: "demonio de tara",
  },
} satisfies IMyloCardEntry;
