import assert from "node:assert/strict";
import { build } from "./build.mjs";
import groups from "./mechanics.json" with { type: "json" };

// Editorial groups are kept out of the deployable edition bundles.
export function coverage({ manifest, files } = build()) {
  const cards = new Map(
    manifest.editions
      .flatMap((edition) => JSON.parse(files.get(edition.path)).cards)
      .map((card) => [card.id, card]),
  );
  const seen = new Set();
  const sections = Object.entries(groups).map(([mechanic, ids]) => {
    const remaining = [];
    for (const id of ids) {
      assert(!seen.has(id), "Card assigned twice " + id);
      seen.add(id);
      const card = cards.get(id);
      assert(card, "Unknown printing " + id);
      if (card.deferredReason)
        remaining.push({ id, reason: card.deferredReason });
      else
        assert(
          card.behavior.some((a) => a.operations.length || a.condition) ||
            Object.values(card.rules ?? {}).some((value) =>
              Array.isArray(value) ? value.length > 0 : Boolean(value),
            ),
          "Empty implementation " + id,
        );
    }
    return {
      mechanic,
      assigned: ids.length,
      enabled: ids.length - remaining.length,
      remaining,
    };
  });
  for (const card of cards.values())
    if (card.deferredReason)
      assert(seen.has(card.id), "Unassigned deferred printing " + card.id);
  return {
    total: seen.size,
    enabled: sections.reduce((n, s) => n + s.enabled, 0),
    sections,
  };
}

if (import.meta.main) {
  const result = coverage();
  if (process.argv.includes("--json"))
    console.log(JSON.stringify(result, null, 2));
  else {
    for (const { mechanic, assigned, enabled, remaining } of result.sections) {
      console.log(enabled + "/" + assigned + "   " + mechanic);
      if (process.argv.includes("--remaining"))
        for (const { id, reason } of remaining)
          console.log("  " + id + "   " + reason);
    }
    console.log(
      result.enabled +
        " enabled, " +
        (result.total - result.enabled) +
        " deferred out of " +
        result.total,
    );
  }
}
