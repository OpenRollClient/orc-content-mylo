import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Nyx",
    es: "Nyx",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque, elige un Aliado de raza Héroe que no podrá atacar o bloquear en este turno.",
  flavorText:
    "La noche cae sobre el mediterráneo, el miedo invade a los mortales.",
  behavior: [],
  deferredReason:
    "AttackDeclaration response window opens only for the defender after attackers are already placed in Zone.Attack, so granting CannotAttack/CannotBlock cannot remove a declared attacker or be played by the attacker before Block.",
  source: {
    recordId: 1701,
    torSlug: "nyx",
    catalogueName: "nyx",
  },
} satisfies IMyloCardEntry;
