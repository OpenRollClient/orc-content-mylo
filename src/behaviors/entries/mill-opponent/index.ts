import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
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
