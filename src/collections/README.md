# Mythos starter collections

Run `bun run build:local` at the package root. It verifies the six collections and writes three files under `build/local`. The standard eight-edition build remains separate.

| File                 | What the host can load                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `el-reto.json`       | Edition 57 with stable local IDs, original Mythos rule choices and a separate list for any unavailable printing                 |
| `reaches.json`       | Five original settings with localized names and flavor, editions 701–705                                                        |
| `starter-terms.json` | Additional rule descriptions in English, Spanish, German, French, Chinese and Japanese for hosts with an older behavior library |

## Editing an entry

Keep each printing number and folder name stable. They determine the card ID. A declaration in `entries/<slug>/index.ts` contains data only. The packers validate the record and compile named flags, triggers, operations, targets and passive modifiers. Use `rules` for passive effects. Omit `behavior` on cards without triggers.

Edition 57 uses the supplied legacy identities. Its 69 ordinary cards have `ordinary: 1`. They follow standard Gold or Ally rules. Every other playable entry requires an executable trigger or a passive rule. Source prose stays in the private reference collection. The entries record timing and targeting decisions in `abilityNotes` where the design calls for an interpretation. The local [lineage table](el-reto/lineages.ts) defines the initial Knight, Dragon and Shadow assignments. A blind name prompt receives the entire eligible catalogue before deck selection to keep both hands private.

The original Reaches use shared card roles, named places and independent effects. The packer checks every language and collection count. The basic Gold cards use the regular resource action. These starter formats use the Mythos engine and keep historical profile eligibility separate.

## Search

Use [cardFacets](../facets.ts) on a resolved printing. Every packed card includes numeric kind, lineage, rarity, edition, keyword and two ability-family masks under `facets`. The filter can combine alternatives in one mask and require an overlap in each selected group. `familyExtraFlags` has its own bit positions. Never merge it into `familyFlags`. Use the stable ID and slug for joins.

Run `bun run test` and the host gameplay suites after changes. Treat each generated JSON file as a build output. Regenerate it from the editable entries.
