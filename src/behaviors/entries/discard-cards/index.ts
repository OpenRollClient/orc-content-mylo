import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "Discard {cards}",
    es: "Descarta {cards}",
    de: "Wirf {cards} ab",
    fr: "Défaussez {cards}",
    zh: "弃掉{cards}",
    jp: "{cards}捨てる",
  },
  variants: {
    opponent: {
      en: "Your opponent discards {cards}",
      es: "Tu oponente descarta {cards}",
      de: "Der Gegner wirft {cards} ab",
      fr: "L’adversaire défausse {cards}",
      zh: "对手弃掉{cards}",
      jp: "相手は{cards}捨てる",
    },
    random: {
      en: "Discard {cards} at random",
      es: "Descarta {cards} al azar",
      de: "Wirf zufällig {cards} ab",
      fr: "Défaussez {cards} au hasard",
      zh: "随机弃掉{cards}",
      jp: "ランダムに{cards}捨てる",
    },
    opponentRandom: {
      en: "Your opponent discards {cards} at random",
      es: "Tu oponente descarta {cards} al azar",
      de: "Der Gegner wirft zufällig {cards} ab",
      fr: "L’adversaire défausse {cards} au hasard",
      zh: "对手随机弃掉{cards}",
      jp: "相手はランダムに{cards}捨てる",
    },
  },
} satisfies IMyloBehaviorEntry;
