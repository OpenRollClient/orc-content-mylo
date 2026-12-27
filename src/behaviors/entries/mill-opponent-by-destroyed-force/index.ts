import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "Deal the destroyed card’s Force as damage to the opposing Castle",
    es: "Haz daño al Castillo oponente igual a la Fuerza de la carta destruida",
    de: "Füge der gegnerischen Burg Schaden in Höhe der Stärke der zerstörten Karte zu",
    fr: "Infligez au Château adverse des dégâts égaux à la Force de la carte détruite",
    zh: "对敌方城堡造成等同被摧毁牌力量的伤害",
    jp: "破壊されたカードの戦力分、相手の城にダメージ",
  },
} satisfies IMyloBehaviorEntry;
