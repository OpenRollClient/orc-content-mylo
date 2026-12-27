import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Ethain",
    es: "Ethain",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ethain entra en juego puedes ver las 4 cartas superiores del Mazo Castillo oponente y devolverlas en cualquier orden. Si lo haces, todos tus Aliados pasan a la Línea de Defensa oponente por el resto del juego.",
  flavorText:
    "La dulce esposa de Midyir jamás tendrá paz, la curiosidad es su maldición.",
  behavior: [],
  deferredReason:
    "Needs control-transfer operation giving controller own Allies to opponent; StealControl only transfers control to source.seatId.",
  source: {
    recordId: 8862,
    torSlug: "ethain",
    catalogueName: "ethain",
  },
} satisfies IMyloCardEntry;
