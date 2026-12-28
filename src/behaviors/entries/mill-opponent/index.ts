import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  variants: {
    perMatchingAlly: {
      en: "Deal 1 damage to the opposing Castle for each Ally you control with this name",
      es: "Haz 1 punto de daño al Castillo oponente por cada Aliado de este nombre que controles",
      de: "Füge der gegnerischen Burg für jeden deiner Verbündeten mit diesem Namen 1 Schaden zu",
      fr: "Infligez 1 dégât au Château adverse pour chaque Allié de ce nom que vous contrôlez",
      zh: "你每操控一名同名盟友，就对敌方城堡造成1点伤害",
      jp: "あなたがコントロールする同名の味方1体につき、相手の城に1ダメージを与える",
    },
  },
  text: {
    en: "Deal {amount} damage to the opposing Castle",
    es: "Haz {amount} de daño al Castillo oponente",
    de: "Füge der gegnerischen Burg {amount} Schaden zu",
    fr: "Infligez {amount} dégâts au Château adverse",
    zh: "对敌方城堡造成{amount}点伤害",
    jp: "相手の城に{amount}ダメージ",
  },
} satisfies IMyloBehaviorEntry;
