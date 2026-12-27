import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "348",
  name: {
    en: "Fantasmas Dorados",
    es: "Fantasmas Dorados",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos tus aliados pueden ser declarados Atacantes. Al finalizar el turno deben ser destruidos.",
  flavorText:
    "Ayer fuiste un campeon. Hoy seras un recuerdo, un sue–o que nos inspire en el campo de batalla.",
  behavior: [],
  deferredReason:
    "Grants all own Allies ability to attack this turn and schedules all of them to be destroyed at End of Turn (ScheduleSelfDestruction only marks source card, not targeted Allies).",
  source: {
    recordId: 9205,
    torSlug: "fantasmas_dorados",
    catalogueName: "fantasmas dorados",
  },
} satisfies IMyloCardEntry;
