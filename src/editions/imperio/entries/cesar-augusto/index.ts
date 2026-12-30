import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Cesar Augusto",
    es: "Cesar Augusto",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "resource-cost"],
  abilityNotes: [
    "Hellenic anniversary #008. Return this Ally to hand as payment to counter a non-Talisman play.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente baje una carta, puedes subir César Augusto a tu mano para anularla.",
  flavorText: "Él dominaría los fuegos de un imperio, como un gigante domina los cielos.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [{ kind: "counter-play", amount: 1 }],
      activationCosts: [{ kind: "return-self-to-hand", amount: 1 }],
      triggerFilter: { kindFlags: ["Ally", "Weapon", "Totem", "Gold"] },
      responseTriggers: ["card-play"],
      unlimitedUses: 1,
    },
  ],
  source: {
    recordId: 8796,
    torSlug: "cesar_augusto",
    catalogueName: "cesar augusto",
  },
} satisfies IMyloCardEntry;
