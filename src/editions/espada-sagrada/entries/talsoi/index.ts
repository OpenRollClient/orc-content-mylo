import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "181",
  name: {
    en: "Talsoi",
    es: "Talsoi",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "attack-or-block"],
  abilityNotes: [
    "While carrying a Weapon, Talsoi gains 1 Force and must attack on each of your turns.",
  ],
  abilityTextEs:
    "Si Talsoi porta un arma, gana + 1 a la fuerza y debe atacar todos tus turnos.",
  flavorText:
    "Estos primos de los Goblin son aún más desorganizados, pero no subestimes el poder de su lanza, hay muchos confiados en el cementerio.",
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
        conditionGate: {
          kind: "has-attached-weapon",
          count: 1,
        },
        grantedCombatFlags: ["MustAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1457,
    torSlug: "talsoi",
    catalogueName: "talsoi",
    unityArtworkId: 581,
  },
} satisfies IMyloCardEntry;
