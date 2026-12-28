import assert from "node:assert/strict";
import { join } from "node:path";
import {
  EMyloDuelForceModifierFlags,
  EMyloDuelCombatFlags,
  EMyloDuelRestrictionFlags,
} from "./src/rules.ts";
import { library } from "./behaviors.mjs";

// Supply only the extra labels used by local cards until the host adopts
// the newer edition bundle. The source of all translations stays in src.
export function starterTerms() {
  const { lexicon, operations } = library();
  const grammar = {};
  for (const key of [
    "battleParticipant",
    "opposingCastle",
    "grantAllyLineage",
    "attackerChoosesBlocker",
    "exchangeControl",
    "copyForceAndAbilities",
    "preventAttackDamage",
    "blockerDestructionMultiplier",
    "responseIncludesGold",
    "inspectRandomHand",
    "inspectOwnTop",
    "blindCardName",
    "revealNamedHand",
    "discardNamedCopy",
    "inspectCards",
    "inspectOpposingHand",
    "inspectOpposingTop",
  ]) {
    assert(lexicon.grammar[key]);
    grammar[key] = lexicon.grammar[key];
  }
  const condition = "require-hand-advantage";
  const explicitDuration =
    operations["modify-turn-force"].variants.explicitDuration;
  assert(explicitDuration && lexicon.attackCondition[condition]);
  const flag = EMyloDuelCombatFlags.CanBeBlocked;
  assert(lexicon.combatFlags[flag]);
  return {
    grammar,
    forceModifierFlags: {
      [EMyloDuelForceModifierFlags.SourceInReserve]:
        lexicon.forceModifierFlags[EMyloDuelForceModifierFlags.SourceInReserve],
    },
    restrictionFlags: {
      [EMyloDuelRestrictionFlags.NoGoldPayment]:
        lexicon.restrictionFlags[EMyloDuelRestrictionFlags.NoGoldPayment],
    },
    combatFlags: { [flag]: lexicon.combatFlags[flag] },
    attackCondition: { [condition]: lexicon.attackCondition[condition] },
    explicitDuration,
  };
}
if (import.meta.main) {
  const file = join(import.meta.dir, "build", "local", "starter-terms.json");
  await Bun.write(file, JSON.stringify(starterTerms()) + "\n");
  console.log(file);
}
