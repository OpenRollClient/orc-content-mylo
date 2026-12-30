// Portable data contracts for the Mylo duel interpreter.
export enum EMyloDuelCardKind {
  Gold = 'gold',
  Ally = 'ally',
  Weapon = 'weapon',
  Totem = 'totem',
  Talisman = 'talisman',
}

export enum EMyloDuelCardKindFlags {
  None = 0,
  Gold = 1 << 10,
  Ally = 1 << 11,
  Weapon = 1 << 12,
  Totem = 1 << 13,
  Talisman = 1 << 14,
  AnyNonGold = Ally | Weapon | Totem | Talisman,
  Any = Gold | Ally | Weapon | Totem | Talisman,
}

export enum EMyloDuelLineage {
  None = 'none',
  Knight = 'knight',
  Faerie = 'faerie',
  Dragon = 'dragon',
  Hero = 'hero',
  Olympian = 'olympian',
  Titan = 'titan',
  Defender = 'defender',
  Challenger = 'challenger',
  Shadow = 'shadow',
  Eternal = 'eternal',
  Pharaoh = 'pharaoh',
  Priest = 'priest',
  Beast = 'beast',
  Vampire = 'vampire',
  Lycanthrope = 'lycanthrope',
}

export enum EMyloDuelLineageFlags {
  None = 0,
  Knight = 1 << 10,
  Faerie = 1 << 11,
  Dragon = 1 << 12,
  Hero = 1 << 13,
  Olympian = 1 << 14,
  Titan = 1 << 15,
  Defender = 1 << 16,
  Challenger = 1 << 17,
  Shadow = 1 << 18,
  Eternal = 1 << 19,
  Pharaoh = 1 << 20,
  Priest = 1 << 21,
  Beast = 1 << 22,
  Vampire = 1 << 23,
  Lycanthrope = 1 << 24,
}

export enum EMyloDuelZone {
  Castle = 'castle',
  Hand = 'hand',
  Reserve = 'reserve',
  Paid = 'paid',
  Defense = 'defense',
  Attack = 'attack',
  Support = 'support',
  Attached = 'attached',
  Graveyard = 'graveyard',
  Banished = 'banished',
  Removed = 'removed',
}

export enum EMyloDuelZoneFlags {
  None = 0,
  Castle = 1 << 10,
  Hand = 1 << 11,
  Reserve = 1 << 12,
  Paid = 1 << 13,
  Defense = 1 << 14,
  Attack = 1 << 15,
  Support = 1 << 16,
  Attached = 1 << 17,
  Graveyard = 1 << 18,
  Banished = 1 << 19,
  Removed = 1 << 20,
  InPlay = Defense | Attack | Support | Attached,
  GoldPlay = Reserve | Paid,
  AllPlay = Defense | Attack | Support | Attached | Reserve | Paid,
}

export enum EMyloDuelAbilityTrigger {
  InsteadOfDraw = 'instead-of-draw',
  ResponseTarget = 'response-target',
  ForcedDiscard = 'forced-discard',
  DiscardedByEffect = 'discarded-by-effect',
  Enter = 'enter',
  Leave = 'leave',
  Attack = 'attack',
  Block = 'block',
  EndTurn = 'end-turn',
  Activate = 'activate',
  Destroyed = 'destroyed',
  TalismanResponse = 'talisman-response',
  Regroup = 'regroup',
  EachRegroup = 'each-regroup',
  RegroupCost = 'regroup-cost',
  VigilStart = 'vigil-start',
  GraveyardVigilStart = 'graveyard-vigil-start',
  Draw = 'draw',
  Discard = 'discard',
  Banish = 'banish',
  OpponentPlay = 'opponent-play',
  OpponentAttack = 'opponent-attack',
  DamageToCastle = 'damage-to-castle',
  Equip = 'equip',
  WhileInGraveyard = 'while-in-graveyard',
  ResponsePlay = 'response-play',
  StartOfCombat = 'start-of-combat',
  CombatEnd = 'combat-end',
  OwnPlay = 'own-play',
  WasBlocked = 'was-blocked',
  BearerDealsCastleDamage = 'bearer-deals-castle-damage',
  BearerLeavesPlay = 'bearer-leaves-play',
  FreeEntry = 'free-entry',
  TalismanWar = 'talisman-war',
  OpponentVigilStart = 'opponent-vigil-start',
  BearerAttack = 'bearer-attack',
  BearerWasBlocked = 'bearer-was-blocked',
  BearerBlockerSurvived = 'bearer-blocker-survived',
  BearerDidNotAttack = 'bearer-did-not-attack',
  BearerDestroyed = 'bearer-destroyed',
  EachEndTurn = 'each-end-turn',
  WhenTargeted = 'when-targeted',
  WhenCountered = 'when-countered',
  OnForceModified = 'on-force-modified',
  SelfDealsCastleDamage = 'self-deals-castle-damage',
  OpponentDraws = 'opponent-draws',
  OpponentDiscards = 'opponent-discards',
  OtherDestroyed = 'other-destroyed',
  OtherBanished = 'other-banished',
  OtherEnters = 'other-enters',
  OtherLeaves = 'other-leaves',
  OwnBlockDeclared = 'own-block-declared',
}

export enum EMyloDuelOperation {
  InvokeAbility = 'invoke-ability',
  ExchangeTop = 'exchange-top',
  StoreCard = 'store-card',
  SkipPhase = 'skip-phase',
  Draw = 'draw',
  MillOpponent = 'mill-opponent',
  DestroyOpponentAlly = 'destroy-opponent-ally',
  IncreaseOwnForce = 'increase-own-force',
  ModifyTurnForce = 'modify-turn-force',
  ScheduleSelfDestruction = 'schedule-self-destruction',
  Destroy = 'destroy',
  MillOpponentByDestroyedForce = 'mill-opponent-by-destroyed-force',
  ProtectBearer = 'protect-bearer',
  IncreaseBearerForce = 'increase-bearer-force',
  Banish = 'banish',
  RemoveFromGame = 'remove-from-game',
  MoveCard = 'move-card',
  SearchZone = 'search-zone',
  LookAndReorder = 'look-and-reorder',
  RevealCards = 'reveal-cards',
  DiscardCards = 'discard-cards',
  GenerateGold = 'generate-gold',
  ModifyCost = 'modify-cost',
  StealControl = 'steal-control',
  GrantFlags = 'grant-flags',
  ApplyAura = 'apply-aura',
  RemoveFlags = 'remove-flags',
  ChangeKindOrLineage = 'change-kind-or-lineage',
  SuppressAbilities = 'suppress-abilities',
  CounterPlay = 'counter-play',
  CancelAbilityOrAttack = 'cancel-ability-or-attack',
  PreventEffect = 'prevent-effect',
  ReflectDamage = 'reflect-damage',
  ChooseMode = 'choose-mode',
  CopyCard = 'copy-card',
  TransferWeapon = 'transfer-weapon',
  PayGold = 'pay-gold',
  RedirectAbility = 'redirect-ability',
  GrantExtraTurn = 'grant-extra-turn',
  RestrictAction = 'restrict-action',
  PlayPermission = 'play-permission',
  RegroupCard = 'regroup-card',
  LoseGame = 'lose-game',
  ForceBlock = 'force-block',
  MillSelf = 'mill-self',
  SetForce = 'set-force',
  OpponentChoice = 'opponent-choice',
  TopNBranch = 'top-n-branch',
}

export enum EMyloDuelDynamicAmount {
  Fixed = 'fixed',
  OwnAllyCount = 'own-ally-count',
  OwnSameNameCount = 'own-same-name-count',
  TotalSameNameCount = 'total-same-name-count',
  OpposingAllyCount = 'opposing-ally-count',
  TotalAllyCount = 'total-ally-count',
  OwnLineageCount = 'own-lineage-count',
  OpposingLineageCount = 'opposing-lineage-count',
  TotalAttackerCount = 'total-attacker-count',
  OtherOwnAttackers = 'other-own-attackers',
  OwnGoldCount = 'own-gold-count',
  OpposingGoldCount = 'opposing-gold-count',
  OwnGraveyardCount = 'own-graveyard-count',
  OpposingGraveyardCount = 'opposing-graveyard-count',
  OwnBanishedCount = 'own-banished-count',
  OpposingBanishedCount = 'opposing-banished-count',
  OwnHandCount = 'own-hand-count',
  OpposingHandCount = 'opposing-hand-count',
  TargetForce = 'target-force',
  TargetCost = 'target-cost',
  SelfForce = 'self-force',
  SelfCost = 'self-cost',
  BearerForce = 'bearer-force',
  PaidGold = 'paid-gold',
  DestroyedForce = 'destroyed-force',
  RevealedMatchCount = 'revealed-match-count',
  SelectedForce = 'selected-force',
  SelectedCost = 'selected-cost',
  SelectedCount = 'selected-count',
  OpposingGoldAdvantage = 'opposing-gold-advantage',
  HighestAllyForce = 'highest-ally-force',
  HighestOpposingAllyForce = 'highest-opposing-ally-force',
  CastleDamageDealt = 'castle-damage-dealt',
  DoubleForce = 'double-force',
  HalfForceUp = 'half-force-up',
  HalfForceDown = 'half-force-down',
  OwnTotemCount = 'own-totem-count',
  TotalTotemCount = 'total-totem-count',
  OwnWeaponCount = 'own-weapon-count',
  OwnZoneCardCount = 'own-zone-card-count',
  OpposingZoneCardCount = 'opposing-zone-card-count',
}

export enum EMyloDuelTargetSide {
  Any = 'any',
  Own = 'own',
  Opposing = 'opposing',
}

export enum EMyloDuelTargetArea {
  Single = 'single',
  All = 'all',
}

export enum EMyloDuelTargetFlags {
  None = 0,
  RequiresWeapon = 1 << 10,
  RequiresUnblockable = 1 << 11,
  AnyNonGold = 1 << 12,
  RequiresAttacking = 1 << 13,
  RequiresDefending = 1 << 14,
  RequiresBlocking = 1 << 15,
  ExcludeSelf = 1 << 16,
  MatchSourceLineage = 1 << 17,
  MatchChosenLineage = 1 << 18,
  MatchChosenKind = 1 << 19,
  IncludeGold = 1 << 20,
  SelfOnly = 1 << 21,
  HighestForce = 1 << 22,
  LowestForce = 1 << 23,
  BlankGoldOnly = 1 << 24,
  EnteredThisTurn = 1 << 25,
  DamagedCastleThisTurn = 1 << 26,
  ExcludeNamed = 1 << 27,
  MatchSelfName = 1 << 28,
  MatchChosenName = 1 << 29,
}

export enum EMyloDuelTiming {
  TurnEnd = 'turn-end',
  NextTurnEnd = 'next-turn-end',
  NextRegroup = 'next-regroup',
}

export enum EMyloDuelBinding {
  EventCard = 'event-card',
  Selection = 'selection',
  PendingCard = 'pending-card',
  PendingTarget = 'pending-target',
}

export enum EMyloDuelDuration {
  Immediate = 'immediate',
  Combat = 'combat',
  UntilEndOfCombat = 'until-end-of-combat',
  Turn = 'turn',
  UntilNextTurn = 'until-next-turn',
  Permanent = 'permanent',
  WhileSourceInPlay = 'while-source-in-play',
}

export enum EMyloDuelMovePlacement {
  Default = 'default',
  CastleTop = 'castle-top',
  CastleBottom = 'castle-bottom',
  CastleTopOrBottom = 'castle-top-or-bottom',
  CastleShuffle = 'castle-shuffle',
  FreePlay = 'free-play',
  FreePlayAttackOnEntry = 'free-play-attack-on-entry',
  DiscountedPlay = 'discounted-play',
  PaidPlay = 'paid-play',
}

export enum EMyloDuelGoldMode {
  VirtualPool = 'virtual-pool',
  UntapPaid = 'untap-paid',
  FromCastleToReserve = 'from-castle-to-reserve',
  ExtraGoldPlay = 'extra-gold-play',
}

export enum EMyloDuelCostKind {
  Gold = 'gold',
  DiscardHand = 'discard-hand',
  BanishFromZone = 'banish-from-zone',
  DestroyOwn = 'destroy-own',
  DestroySelf = 'destroy-self',
  MillSelf = 'mill-self',
  SacrificeSelf = 'sacrifice-self',
  PayGoldRestricted = 'pay-gold-restricted',
  PaySelfGold = 'pay-self-gold',
  BanishSelf = 'banish-self',
  ShuffleSelfIntoCastle = 'shuffle-self-into-castle',
  ReturnSelfToHand = 'return-self-to-hand',
  PayTargetCost = 'pay-target-cost',
  DestroyOwnGold = 'destroy-own-gold',
  BanishOwnGold = 'banish-own-gold',
  MoveSelfToCastleBottom = 'move-self-to-castle-bottom',
  ReturnOwnToHand = 'return-own-to-hand',
  ShuffleOwnIntoCastle = 'shuffle-own-into-castle',
}

export enum EMyloDuelRestrictionFlags {
  None = 0,
  NoTalismans = 1 << 10,
  NoAllies = 1 << 11,
  NoWeapons = 1 << 12,
  NoTotems = 1 << 13,
  NoGold = 1 << 14,
  NoAttack = 1 << 15,
  NoBlock = 1 << 16,
  NoDraw = 1 << 17,
  NoSearch = 1 << 18,
  NoActivate = 1 << 19,
  NoRegroup = 1 << 20,
  NoGraveyardPlay = 1 << 21,
  NoBanish = 1 << 22,
  NoEquip = 1 << 23,
  NoResponse = 1 << 24,
  NoExtraGold = 1 << 25,
  MaxOneAttacker = 1 << 26,
  MaxOneCardPerTurn = 1 << 27,
  NoGoldPayment = 1 << 28,
}

export enum EMyloDuelPreventKind {
  AbilityEffect = 'ability-effect',
  Departure = 'departure',
  Destruction = 'destruction',
  Banish = 'banish',
  CastleDamage = 'castle-damage',
  CombatDamage = 'combat-damage',
  Talisman = 'talisman',
}

export enum EMyloDuelConditionKind {
  SourceAttacked = 'source-attacked',
  OpponentTurn = 'opponent-turn',
  MinDistinctLineages = 'min-distinct-lineages',
  None = 'none',
  MinOtherLineageOrKind = 'min-other-lineage-or-kind',
  MinOwnLineageInPlay = 'min-own-lineage-in-play',
  MinOpposingLineageInPlay = 'min-opposing-lineage-in-play',
  MinOwnAlliesInPlay = 'min-own-allies-in-play',
  OnlyAllyInPlay = 'only-ally-in-play',
  MinZoneCount = 'min-zone-count',
  HasAttachedWeapon = 'has-attached-weapon',
  DuringCombat = 'during-combat',
  DuringVigil = 'during-vigil',
  InResponseWindow = 'in-response-window',
  OpposingHasKindInPlay = 'opposing-has-kind-in-play',
  OwnHasKindInPlay = 'own-has-kind-in-play',
  MaxZoneCount = 'max-zone-count',
  AllAlliesMatch = 'all-allies-match',
  SourceInDefense = 'source-in-defense',
  SourceAttacking = 'source-attacking',
  SourceBlocking = 'source-blocking',
  SourceBlockedThisTurn = 'source-blocked-this-turn',
  DeclaredAttack = 'declared-attack',
  CopiesInPlay = 'copies-in-play',
  UnlinkedInDefense = 'unlinked-in-defense',
  HasLineageCompanion = 'has-lineage-companion',
  BearerMatches = 'bearer-matches',
  BearerAttacked = 'bearer-attacked',
  ControlsNamedCard = 'controls-named-card',
  ControlsNameOrKind = 'controls-name-or-kind',
  HasOwnLineageCount = 'has-own-lineage-count',
  OpponentControlsKind = 'opponent-controls-kind',
  OpponentControlsLineage = 'opponent-controls-lineage',
  MinOpposingAlliesInPlay = 'min-opposing-allies-in-play',
  MaxOwnAlliesInPlay = 'max-own-allies-in-play',
  SelfEnteredThisTurn = 'self-entered-this-turn',
  TurnNumberMin = 'turn-number-min',
  MoreOpposingAllies = 'more-opposing-allies',
  MoreOwnAllies = 'more-own-allies',
  GoldParityOrBehind = 'gold-parity-or-behind',
}

export enum EMyloDuelChoiceKind {
  SelectCards = 'select-cards',
  ReorderCards = 'reorder-cards',
  ChooseMode = 'choose-mode',
  ChooseLineage = 'choose-lineage',
  ChooseCardKind = 'choose-card-kind',
  ConfirmOptional = 'confirm-optional',
  ChooseCardName = 'choose-card-name',
}

export enum EMyloDuelResponseTriggerKind {
  BeforeRegroup = 'before-regroup',
  BeforeTalismanWar = 'before-talisman-war',
  LeavePlay = 'leave-play',
  Shuffle = 'shuffle',
  Mill = 'mill',
  CounterAttempt = 'counter-attempt',
  AllyPlayed = 'ally-played',
  CardEntered = 'card-entered',
  AllyCastleDamage = 'ally-castle-damage',
  BlockDeclaration = 'block-declaration',
  AttackReady = 'attack-ready',
  DamageAssignment = 'damage-assignment',
  DamageDealt = 'damage-dealt',
  FinalPhase = 'final-phase',
  VigilPhase = 'vigil-phase',
  RegroupPhase = 'regroup-phase',
  AllyShuffled = 'ally-shuffled',
  CastleEmpty = 'castle-empty',
  DirectDamage = 'direct-damage',
  None = 'none',
  CardPlay = 'card-play',
  AbilityActivation = 'ability-activation',
  AttackDeclaration = 'attack-declaration',
  Destruction = 'destruction',
  Banish = 'banish',
  CastleDamage = 'castle-damage',
}

export enum EMyloDuelForceCondition {
  SelfPerOwnAlly = 'self-per-own-ally',
  SelfPerOwnCopy = 'self-per-own-copy',
  SelfWithWeapon = 'self-with-weapon',
  SelfPerOwnGoldInPlay = 'self-per-own-gold-in-play',
  OwnLineage = 'own-lineage',
  OtherOwnLineage = 'other-own-lineage',
  AllLineage = 'all-lineage',
  OwnUnblockable = 'own-unblockable',
  Bearer = 'bearer',
  BearerLineage = 'bearer-lineage',
  SelfPerAttachedWeapon = 'self-per-attached-weapon',
  SelfPerOwnZoneCard = 'self-per-own-zone-card',
  SelfPerOpposingZoneCard = 'self-per-opposing-zone-card',
  SelfIfAlone = 'self-if-alone',
  AllOwnAllies = 'all-own-allies',
  AlliesExceptBearer = 'allies-except-bearer',
  OtherOwnAllies = 'other-own-allies',
  AllOpposingAllies = 'all-opposing-allies',
  AllOpposingLineage = 'all-opposing-lineage',
  AllAllies = 'all-allies',
  BearerPerOpposingAlly = 'bearer-per-opposing-ally',
  BearerPerOtherOwnAlly = 'bearer-per-other-own-ally',
  BearerPerOwnZoneCard = 'bearer-per-own-zone-card',
  BearerPerKindInPlay = 'bearer-per-kind-in-play',
  SelfPerOpposingAlly = 'self-per-opposing-ally',
  SelfPerOwnGraveyardLineage = 'self-per-own-graveyard-lineage',
  SelfPerOwnLineage = 'self-per-own-lineage',
  SelfPerOpposingLineage = 'self-per-opposing-lineage',
  SelfPerOwnHand = 'self-per-own-hand',
  SelfPerOpposingHand = 'self-per-opposing-hand',
  SelfPerOpposingGold = 'self-per-opposing-gold',
  SelfPerOwnKind = 'self-per-own-kind',
  SelfPerOpposingKind = 'self-per-opposing-kind',
  SelfPerAttacker = 'self-per-attacker',
  SelfWhileAttacking = 'self-while-attacking',
  SelfWhileBlocking = 'self-while-blocking',
  SelfIfControlsNamed = 'self-if-controls-named',
  SelfIfControlsLineage = 'self-if-controls-lineage',
  SelfIfControlsKind = 'self-if-controls-kind',
  BearerIfAttacking = 'bearer-if-attacking',
  BearerIfBlocking = 'bearer-if-blocking',
  BearerPerOwnLineage = 'bearer-per-own-lineage',
  BearerPerOwnGold = 'bearer-per-own-gold',
}

export enum EMyloDuelForceModifierFlags {
  None = 0,
  GrantsAttackOnEntry = 1 << 10,
  GrantsUnblockable = 1 << 11,
  GrantsIndestructible = 1 << 12,
  GrantsUnbanishable = 1 << 13,
  GrantsImmuneTalismans = 1 << 14,
  GrantsImmuneAbilities = 1 << 15,
  SourceInReserve = 1 << 16,
}

export enum EMyloDuelAttackCondition {
  AllowEntryWithOwnLineage = 'allow-entry-with-own-lineage',
  RequireOpposingLineage = 'require-opposing-lineage',
  RequireOwnLineage = 'require-own-lineage',
  RequireWeapon = 'require-weapon',
  RequireHandAdvantage = 'require-hand-advantage',
}

export interface IMyloDuelAttackGate {
  readonly condition: EMyloDuelAttackCondition
  readonly lineage: EMyloDuelLineage
}

export enum EMyloDuelCardFlags {
  None = 0,
  Unblockable = 1 << 10,
  BearerUnblockable = 1 << 11,
  BattleOnly = 1 << 12,
  VigilOnly = 1 << 13,
  AttackOnEntry = 1 << 14,
  BlockOnly = 1 << 15,
  CannotBearWeapon = 1 << 16,
  BearerTalismanProtected = 1 << 17,
  BearerImmuneOpposingAllyAbilities = 1 << 18,
  Indestructible = 1 << 19,
  Unbanishable = 1 << 20,
  SupportLineWeapon = 1 << 21,
  UnlimitedWeapons = 1 << 22,
  Errante = 1 << 23,
  Unique = 1 << 24,
  Challenger = 1 << 25,
  Flash = 1 << 26,
  Exhume = 1 << 27,
  ActiveGold = 1 << 28,
  Loyalty = 1 << 29,
  PlayFromHandOnly = 1 << 30,
}

export enum EMyloDuelProtectionFlags {
  None = 0,
  ImmuneTalismans = 1 << 10,
  ImmuneAbilities = 1 << 11,
  ImmuneWeapons = 1 << 12,
  ImmuneTotems = 1 << 13,
  ImmuneOpposingEffects = 1 << 14,
  ImmuneOpposingAllies = 1 << 15,
  ImmuneOpposingTalismans = 1 << 16,
  CannotAttack = 1 << 17,
  CannotBlock = 1 << 18,
  CannotRegroup = 1 << 19,
  Mercenary = 1 << 20,
  CannotBeTargeted = 1 << 21,
  CannotBeDestroyedByCombat = 1 << 22,
  CannotBeCountered = 1 << 23,
  BearerIndestructible = 1 << 24,
  BearerUnbanishable = 1 << 25,
  BearerImmuneAbilities = 1 << 26,
  BearerAttackOnEntry = 1 << 27,
  ProtectedFromDamage = 1 << 28,
  CannotLeavePlay = 1 << 29,
  LeaveOnlyByCombat = 1 << 30,
}

export enum EMyloDuelCombatFlags {
  None = 0,
  CanBlockUnblockable = 1 << 10,
  MustBlock = 1 << 11,
  MustAttack = 1 << 12,
  CannotAttackAlone = 1 << 13,
  OnlyDeclaredAttacker = 1 << 14,
  CanBlockMultiple = 1 << 15,
  BearerCannotBlock = 1 << 16,
  BearerCannotBeShuffled = 1 << 17,
  BearerImmuneOpposingEffects = 1 << 18,
  CannotBeShuffled = 1 << 19,
  NoCounter = 1 << 20,
  BearerCannotAttack = 1 << 21,
  BearerMustAttack = 1 << 22,
  BearerCanBlockUnblockable = 1 << 23,
  WeaponFreeEquip = 1 << 24,
  AllowOpposingEquip = 1 << 25,
  CannotBeTargetedByOpposing = 1 << 26,
  CannotBeDestroyedByAbilities = 1 << 27,
  DamageAsUnblocked = 1 << 28,
  CanBeBlocked = 1 << 29,
  RequireDeclaration = 1 << 30,
}

export interface IMyloDuelOperationTargetConfig {
  readonly unableToAttack?: 1
  readonly affectsOwn?: 1
  readonly minCopiesInPlay?: number
  readonly destroyedThisTurn?: 1
  readonly combatDestroyed?: 1
  readonly blockedAttacker?: 1
  readonly unblockedAttacker?: 1
  readonly battleParticipant?: 1
  readonly equalSourceForce?: 1
  readonly equalSelectedCost?: 1
  readonly equalSelectedKind?: 1
  readonly equalPendingKind?: 1
  readonly equalPendingName?: 1
  readonly minPendingCost?: 1
  readonly maxCostByOwnTotems?: 1
  readonly maxMilledCost?: 1
  readonly revealedOnly?: 1
  readonly equalSelectedForce?: 1
  readonly maxSourceForce?: 1
  readonly withAbility?: 1
  readonly indestructibleOnly?: 1
  readonly modifiesOwnForce?: 1
  readonly modifiesForce?: 1
  readonly side: EMyloDuelTargetSide
  readonly area: EMyloDuelTargetArea
  readonly bearerOnly?: 1
  readonly bearerBlockerOnly?: 1
  readonly lineage: EMyloDuelLineage
  readonly flags: EMyloDuelTargetFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly excludeLineage?: EMyloDuelLineage
  readonly lineageFlags?: EMyloDuelLineageFlags
  readonly minForce?: number
  readonly maxCost?: number
  readonly minCost?: number
  readonly nameWord?: string
  readonly alternateNameWord?: string
  readonly cardNameKey?: string
}

export interface IMyloDuelCardFilterConfig {
  readonly excludeSelf?: 1
  readonly nameWord?: string
  readonly alternateNameWord?: string
  readonly requiresWeapon?: 1
  readonly rarity?: string
  readonly unblockable?: 1
  readonly enteredThisTurn?: 1
  readonly attackedThisTurn?: 1
  readonly side?: EMyloDuelTargetSide
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly lineage?: EMyloDuelLineage
  readonly lineageFlags?: EMyloDuelLineageFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly minCost?: number
  readonly maxCost?: number
  readonly minForce?: number
  readonly maxForce?: number
  readonly cardNameKey?: string
}

export interface IMyloDuelConditionConfig {
  readonly minCost?: number
  readonly minForce?: number
  readonly maxForce?: number
  readonly kind: EMyloDuelConditionKind
  readonly lineage?: EMyloDuelLineage
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly side?: EMyloDuelTargetSide
  readonly count?: number
  readonly nameWord?: string
  readonly alternateNameWord?: string
  readonly cardNameKey?: string
  readonly negated?: 1
}

export interface IMyloDuelCostConfig {
  readonly perAttacker?: 1
  readonly choosePayment?: 1
  readonly kind: EMyloDuelCostKind
  readonly amount: number
  readonly zones?: EMyloDuelZoneFlags
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly lineage?: EMyloDuelLineage
}

export interface IMyloDuelModeBranchConfig {
  readonly oncePerTurn?: 1
  readonly condition?: IMyloDuelConditionConfig
  readonly minCastleCount?: number
  readonly cost?: IMyloDuelCostConfig
  readonly minHandCount?: number
  readonly label: string
  readonly operations: readonly IMyloDuelOperationConfig[]
}

/** A public catalogue option independent of either player's deck. */
export interface IMyloDuelPublicNameConfig {
  readonly key: string
  readonly label: string
}

export interface IMyloDuelOperationConfig {
  readonly publicNamePool?: readonly IMyloDuelPublicNameConfig[]
  readonly inspectOnly?: 1
  readonly keepUnchosen?: 1
  readonly invokeTrigger?: EMyloDuelAbilityTrigger
  readonly invokeCopy?: 1
  readonly castForController?: 1
  readonly declareEffectCopy?: 1
  readonly activeUnderSource?: 1
  readonly storageLimit?: number
  readonly counterOffer?: 1
  readonly voluntary?: 1
  readonly compareDiscards?: 1
  readonly keepOnePerKind?: 1
  readonly suppressBeforeMove?: 1
  readonly adjustHandTo?: number
  readonly swapPrintedStats?: 1
  readonly lockForce?: 1
  readonly clearForce?: 1
  readonly allowAttack?: 1
  readonly preventAttackDamage?: 1
  readonly pairOpposingForce?: 1
  readonly exchangeControl?: 1
  readonly holdForPayment?: 1
  readonly copiesToKeep?: number
  readonly returnZone?: EMyloDuelZone
  readonly cannotBlockLineage?: EMyloDuelLineage
  readonly millPerDeclaration?: number
  readonly perDeclaredAttacker?: 1
  readonly cancelDeclaration?: 1
  readonly ifNamedInHand?: 1
  readonly ifNamedAbsent?: 1
  readonly joinsAttack?: 1
  readonly replaceBlocker?: 1
  readonly blockWithSource?: 1
  readonly finishOpposingTurn?: 1
  readonly paidUntilFinal?: 1
  readonly aura?: IMyloDuelAuraConfig
  readonly useName?: 1
  readonly useKind?: 1
  readonly useLineage?: 1
  readonly captureTargets?: 1
  readonly linkTarget?: 1
  readonly nextTurnOnly?: 1
  readonly forOpponent?: 1
  readonly eventBatch?: 1
  readonly asCost?: 1
  readonly sourceZones?: EMyloDuelZoneFlags
  readonly nextPlayFree?: 1
  readonly discardBothHandsFirst?: 1
  readonly banishedLineage?: EMyloDuelLineage
  readonly requireBanished?: 1
  readonly finishBeforeDeparture?: 1
  readonly protectNextPlay?: EMyloDuelCardKind
  readonly requireDestroyed?: 1
  readonly maxDestroyedCost?: number
  readonly selectedNameWord?: string
  readonly requireMilled?: 1
  readonly requireMilledMatch?: 1
  readonly requireRevealMatch?: 1
  readonly applyToSource?: 1
  readonly noMatchZone?: EMyloDuelZone
  readonly noMatchPlacement?: EMyloDuelMovePlacement
  readonly matchGoldCost?: number
  readonly durationTurns?: number
  readonly restoreZone?: 1
  readonly timing?: EMyloDuelTiming
  readonly binding?: EMyloDuelBinding
  readonly ifUnplayed?: 1
  readonly ifNoAttack?: 1
  readonly checkAtStart?: 1
  readonly controllerChoice?: 1
  readonly select?: 1
  readonly allCopies?: 1
  readonly exactCount?: 1
  readonly protectWhileSource?: 1
  readonly freePlayForOwner?: 1
  readonly presentLineages?: 1
  readonly topLimit?: number
  readonly privateSelection?: 1
  readonly topOnly?: 1
  readonly bottomOnly?: 1
  readonly revealSelection?: 1
  readonly kind: EMyloDuelOperation
  readonly amount: number
  readonly maxTargetForce: number | null
  readonly target?: IMyloDuelOperationTargetConfig
  readonly fromZones?: EMyloDuelZoneFlags
  readonly toZone?: EMyloDuelZone
  readonly placement?: EMyloDuelMovePlacement
  readonly duration?: EMyloDuelDuration
  readonly cardFlags?: EMyloDuelCardFlags
  readonly protectionFlags?: EMyloDuelProtectionFlags
  readonly combatFlags?: EMyloDuelCombatFlags
  readonly restrictionFlags?: EMyloDuelRestrictionFlags
  readonly restrictionLineage?: EMyloDuelLineage
  readonly goldMode?: EMyloDuelGoldMode
  readonly restrictedKindFlags?: EMyloDuelCardKindFlags
  readonly restrictedLineage?: EMyloDuelLineage
  readonly preventKind?: EMyloDuelPreventKind
  readonly newKind?: EMyloDuelCardKind
  readonly newLineage?: EMyloDuelLineage
  readonly minCount?: number
  readonly maxCount?: number
  readonly optional?: 1
  readonly random?: 1
  readonly opponentChooses?: 1
  readonly copyAbilitiesToBearer?: 1
  readonly copyForceAndAbilities?: 1
  readonly copyAbilitiesOnly?: 1
  readonly swapCurrentForce?: 1
  readonly modes?: readonly IMyloDuelModeBranchConfig[]
  readonly chooseKind?: EMyloDuelChoiceKind
  readonly condition?: IMyloDuelConditionConfig
  readonly playCostDelta?: number
  readonly freePlay?: 1
  readonly dynamicAmount?: EMyloDuelDynamicAmount
  readonly dynamicMultiplier?: number
  readonly dynamicLineage?: EMyloDuelLineage
  readonly dynamicZones?: EMyloDuelZoneFlags
  readonly dynamicKindFlags?: EMyloDuelCardKindFlags
  readonly dynamicNameWord?: string
  readonly dynamicCap?: number
  readonly dynamicBase?: number
  readonly cardNameKey?: string
  readonly punisherCost?: IMyloDuelCostConfig
  readonly acceptOperations?: readonly IMyloDuelOperationConfig[]
  readonly fallbackOperations?: readonly IMyloDuelOperationConfig[]
  readonly matchZone?: EMyloDuelZone
  readonly matchPlacement?: EMyloDuelMovePlacement
  readonly missZone?: EMyloDuelZone
  readonly missPlacement?: EMyloDuelMovePlacement
}

export interface IMyloDuelAbilityConfig {
  readonly oncePerName?: 1
  readonly alsoDuringCombat?: 1
  readonly unlimitedUses?: 1
  readonly responseRevealsHand?: 1
  readonly responseIncludesGold?: 1
  readonly responseTargetedOnly?: 1
  readonly banishOnPlay?: 1
  readonly responseLeavesPlay?: 1
  readonly activator?: EMyloDuelTargetSide
  readonly responseByOpponent?: 1
  readonly responseAbilityOnly?: 1
  readonly responseTriggered?: 1
  readonly responseAffectsBearer?: 1
  readonly responseDiscardOwn?: 1
  readonly responseSelfOnly?: 1
  readonly responseAffectsSelf?: 1
  readonly responseTarget?: IMyloDuelCardFilterConfig
  readonly responseOperations?: readonly EMyloDuelOperation[]
  readonly responseCannotAttack?: 1
  readonly responseDestination?: EMyloDuelZone
  readonly responseFrom?: EMyloDuelZone
  readonly responseCount?: number
  readonly allAttacking?: 1
  readonly trigger: EMyloDuelAbilityTrigger
  readonly goldCost: number
  readonly operations: readonly IMyloDuelOperationConfig[]
  readonly usesPerTurn?: number
  readonly activationCosts?: readonly IMyloDuelCostConfig[]
  readonly optional?: 1
  readonly triggerFilter?: IMyloDuelCardFilterConfig
  readonly condition?: IMyloDuelConditionConfig
  readonly responseTriggers?: readonly EMyloDuelResponseTriggerKind[]
}

export interface IMyloDuelForceModifierConfig {
  readonly lineageFlags?: EMyloDuelLineageFlags
  readonly includeOpponents?: 1
  readonly minCost?: number
  readonly minForce?: number
  readonly condition: EMyloDuelForceCondition
  readonly amount: number
  readonly lineage: EMyloDuelLineage
  readonly flags?: EMyloDuelForceModifierFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly cardNameKey?: string
  readonly conditionGate?: IMyloDuelConditionConfig
  readonly grantedCardFlags?: EMyloDuelCardFlags
  readonly grantedProtectionFlags?: EMyloDuelProtectionFlags
  readonly grantedCombatFlags?: EMyloDuelCombatFlags
  readonly cap?: number
}

export interface IMyloDuelAuraConfig {
  readonly destroyedOnlyBy?: IMyloDuelCardFilterConfig
  readonly cannotBeDestroyedBy?: IMyloDuelCardFilterConfig
  readonly suspendContinuous?: 1
  readonly preventGoldGeneration?: 1
  readonly preventReserve?: 1
  readonly doubleReserve?: 1
  readonly preventMill?: 1
  readonly preventShuffleFromGrave?: 1
  readonly hideHand?: 1
  readonly extraWeaponSlots?: number
  readonly denyZones?: EMyloDuelZoneFlags
  readonly restoreZones?: EMyloDuelZoneFlags
  readonly denyPlays?: 1
  readonly suppress?: 1
  readonly ignoreSuppression?: 1
  readonly ignoreForce?: 1
  readonly noForceGains?: 1
  readonly invertGains?: 1
  readonly preventForceEffects?: 1
  readonly requiresUnableToAttack?: 1
  readonly unblockedOnly?: 1
  readonly forceMultiplier?: number
  readonly millOnPlay?: number
  readonly protectGold?: 1
  readonly uniqueInPlay?: 1
  readonly targetGoldTax?: number
  readonly taxTargetsOnly?: 1
  readonly selfOnly?: 1
  readonly taxKindFlags?: EMyloDuelCardKindFlags
  readonly removeLineage?: 1
  readonly blockTurnActivations?: 1
  readonly preventAttackFromForce?: number
  readonly attackGold?: number
  readonly directDamageDelta?: number
  readonly drawBottom?: 1
  readonly banishGraveyard?: 1
  readonly returnOnDestruction?: 1
  readonly silenceOnReplay?: 1
  readonly resistOpposingAllyRemoval?: 1
  readonly drawInFinalOnly?: 1
  readonly zones?: EMyloDuelZoneFlags
  readonly nameWord?: string
  readonly alternateNameWord?: string
  readonly cardNameKey?: string
  readonly requiresWeapon?: 1
  readonly requiresFlags?: EMyloDuelCardFlags
  readonly matchAnyFlag?: 1
  readonly handSizeDelta?: number
  readonly revealHand?: 1
  readonly forceDelta?: number
  readonly setForce?: number
  readonly maxPlaysPerTurn?: number
  readonly maxPlaysPerBattle?: number
  readonly protectGraveyardFromBanish?: 1
  readonly protectHand?: 1
  readonly preventCounter?: 1
  readonly side: EMyloDuelTargetSide
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly lineage?: EMyloDuelLineage
  readonly lineageFlags?: EMyloDuelLineageFlags
  readonly excludeSelf?: 1
  readonly bearerOnly?: 1
  readonly condition?: IMyloDuelConditionConfig
  readonly cardFlags?: EMyloDuelCardFlags
  readonly protectionFlags?: EMyloDuelProtectionFlags
  readonly combatFlags?: EMyloDuelCombatFlags
  readonly handSizeCap?: number
  readonly weaponFreeEquip?: 1
  readonly allowOpposingEquip?: 1
  readonly restrictionFlags?: EMyloDuelRestrictionFlags
  readonly restrictionLineage?: EMyloDuelLineage
}

export interface IMyloDuelCostModifierConfig {
  readonly fromZones?: EMyloDuelZoneFlags
  readonly condition?: IMyloDuelConditionConfig
  readonly cardNameKey?: string
  readonly equippingSource?: 1
  readonly selfOnly?: 1
  readonly setCost?: number
  readonly side: EMyloDuelTargetSide
  readonly kindFlags: EMyloDuelCardKindFlags
  readonly lineage: EMyloDuelLineage
  readonly amount: number
  readonly minCost?: number
}

export interface IMyloDuelRestrictionConfig {
  readonly side: EMyloDuelTargetSide
  readonly flags: EMyloDuelRestrictionFlags
  readonly lineage?: EMyloDuelLineage
  readonly condition?: IMyloDuelConditionConfig
}

export interface IMyloDuelPlayPermissionConfig {
  readonly side: EMyloDuelTargetSide
  readonly fromZones: EMyloDuelZoneFlags
  readonly kindFlags: EMyloDuelCardKindFlags
  readonly lineage?: EMyloDuelLineage
  readonly costDelta?: number
  readonly freePlay?: 1
  readonly extraGoldPlays?: number
}

export interface IMyloDuelEquipGate {
  readonly minForce?: number
  readonly cardFlags?: EMyloDuelCardFlags
  readonly side?: EMyloDuelTargetSide
  readonly cardNameKey?: string
  readonly lineage: EMyloDuelLineage
}

export interface IMyloDuelBearerConfig {
  readonly attackGold?: number
  readonly attackMill?: number
  readonly responsePriority?: 1
  readonly regroupGold?: number
  readonly blockGold?: number
  readonly forceMultiplier?: number
  readonly noWeakerBlockers?: 1
  readonly maxBlockCount?: number
  readonly multiBlockLineage?: EMyloDuelLineage
  readonly splitBlockForce?: 1
  readonly minRegroupForce?: number
  readonly blockerForce?: number
  readonly printedForceOnly?: 1
  readonly suppressAbilities?: 1
  readonly noOverflow?: 1
  readonly banishDamage?: 1
}

export interface IMyloDuelCombatConfig {
  readonly silenceRivalAbilities?: 1
  readonly playCost?: IMyloDuelOperationConfig
  readonly declarationCost?: IMyloDuelOperationConfig
  readonly attackDeclarationCost?: IMyloDuelOperationConfig
  readonly blockGold?: number
  readonly splitBlockForce?: 1
  readonly armedMaxBlocks?: number
  readonly attackerChoosesBlocker?: 1
  readonly blockOnlyAgainst?: IMyloDuelCardFilterConfig
  readonly requireBlocker?: IMyloDuelCardFilterConfig
  readonly excludeBlocker?: IMyloDuelCardFilterConfig
  readonly blockerDestructionMultiplier?: number
  readonly minCompanions?: number
  readonly companionLineage?: EMyloDuelLineage
  readonly mayAccompany?: string
  readonly allMustAttack?: 1
  readonly requireDeclaration?: 1
  readonly forceMultiplier?: number
  readonly minBlocked?: number
  readonly onlyBlocker?: 1
  readonly unblockedAttacker?: 1
}

export interface IMyloDuelCardConfig {
  readonly exhumeWhen?: IMyloDuelConditionConfig
  readonly attackWhen?: IMyloDuelConditionConfig
  readonly destroyUnless?: IMyloDuelConditionConfig
  readonly alsoKind?: EMyloDuelCardKind
  readonly alsoLineage?: EMyloDuelLineage
  readonly grantAllyLineage?: EMyloDuelLineage
  readonly combat?: IMyloDuelCombatConfig
  readonly rarity?: string
  readonly extraDamageWhen?: IMyloDuelConditionConfig
  readonly castleDamageMultiplier?: number
  readonly bearer?: IMyloDuelBearerConfig
  readonly id: string
  readonly kind: EMyloDuelCardKind
  readonly lineage: EMyloDuelLineage
  readonly cost: number
  readonly force: number
  readonly flags: EMyloDuelCardFlags
  readonly abilities: readonly IMyloDuelAbilityConfig[]
  readonly forceModifiers: readonly IMyloDuelForceModifierConfig[]
  readonly protectionFlags?: EMyloDuelProtectionFlags
  readonly combatFlags?: EMyloDuelCombatFlags
  readonly cardNameKey?: string
  readonly attackGate?: IMyloDuelAttackGate
  readonly equipGate?: IMyloDuelEquipGate
  readonly weaponCapacityBonus?: number
  readonly maxBlockCount?: number
  readonly attackCosts?: readonly IMyloDuelCostConfig[]
  readonly costModifiers?: readonly IMyloDuelCostModifierConfig[]
  readonly restrictions?: readonly IMyloDuelRestrictionConfig[]
  readonly playPermissions?: readonly IMyloDuelPlayPermissionConfig[]
  readonly auras?: readonly IMyloDuelAuraConfig[]
  readonly machineryAllyMinimum?: number
}
