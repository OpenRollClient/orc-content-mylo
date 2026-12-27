import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "Search {source} for {cards} and move them to {destination}",
    es: "Busca {cards} en {source} y mueve la selección a {destination}",
    de: "Suche in {source} nach {cards} und verschiebe sie nach {destination}",
    fr: "Cherchez {cards} dans {source} et déplacez la sélection vers {destination}",
    zh: "在{source}中查找{cards}并移至{destination}",
    jp: "{source}から{cards}探し、{destination}に移す",
  },
  variants: {
    one: {
      en: "Search {source} for {cards} and move it to {destination}",
      es: "Busca {cards} en {source} y ponla en {destination}",
      de: "Suche in {source} nach {cards} und lege sie in {destination}",
      fr: "Cherchez {cards} dans {source} et placez la carte dans {destination}",
      zh: "在{source}中查找{cards}并移至{destination}",
      jp: "{source}から{cards}探し、{destination}に移す",
    },
  },
} satisfies IMyloBehaviorEntry;
