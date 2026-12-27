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
  Enter = 'enter',
  Leave = 'leave',
  Attack = 'attack',
  Block = 'block',
  EndTurn = 'end-turn',
  Activate = 'activate',
  Destroyed = 'destroyed',
  TalismanResponse = 'talisman-response',
  Regroup = 'regroup',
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
  WhenTargeted = 'when-targeted',
  WhenCountered = 'when-countered',
  OnForceModified = 'on-force-modified',
  SelfDealsCastleDamage = 'self-deals-castle-damage',
  OpponentDraws = 'opponent-draws',
  OpponentDiscards = 'opponent-discards',
  OtherDestroyed = 'other-destroyed',
  OtherEnters = 'other-enters',
}

export enum EMyloDuelOperation {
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
  RemoveFlags = 'remove-flags',
  ChangeKindOrLineage = 'change-kind-or-lineage',
  SuppressAbilities = 'suppress-abilities',
  CounterPlay = 'counter-play',
  CancelAbilityOrAttack = 'cancel-ability-or-attack',
  PreventEffect = 'prevent-effect',
  ReflectDamage = 'reflect-damage',
  ChooseMode = 'choose-mode',
  CopyCard = 'copy-card',
  GrantExtraTurn = 'grant-extra-turn',
  RestrictAction = 'restrict-action',
  PlayPermission = 'play-permission',
  RegroupCard = 'regroup-card',
  ForceBlock = 'force-block',
  MillSelf = 'mill-self',
  SetForce = 'set-force',
  OpponentChoice = 'opponent-choice',
  TopNBranch = 'top-n-branch',
}

export enum EMyloDuelDynamicAmount {
  Fixed = 'fixed',
  OwnAllyCount = 'own-ally-count',
  OpposingAllyCount = 'opposing-ally-count',
  TotalAllyCount = 'total-ally-count',
  OwnLineageCount = 'own-lineage-count',
  OpposingLineageCount = 'opposing-lineage-count',
  TotalAttackerCount = 'total-attacker-count',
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
  DoubleForce = 'double-force',
  HalfForceUp = 'half-force-up',
  HalfForceDown = 'half-force-down',
  OwnTotemCount = 'own-totem-count',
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
  CastleShuffle = 'castle-shuffle',
  FreePlay = 'free-play',
  FreePlayAttackOnEntry = 'free-play-attack-on-entry',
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
  MillSelf = 'mill-self',
  SacrificeSelf = 'sacrifice-self',
  PayGoldRestricted = 'pay-gold-restricted',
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
}

export enum EMyloDuelPreventKind {
  Destruction = 'destruction',
  Banish = 'banish',
  CastleDamage = 'castle-damage',
  CombatDamage = 'combat-damage',
  Talisman = 'talisman',
}

export enum EMyloDuelConditionKind {
  None = 'none',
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
  SourceInDefense = 'source-in-defense',
  SourceAttacking = 'source-attacking',
  SourceBlocking = 'source-blocking',
  ControlsNamedCard = 'controls-named-card',
  HasOwnLineageCount = 'has-own-lineage-count',
  OpponentControlsKind = 'opponent-controls-kind',
  OpponentControlsLineage = 'opponent-controls-lineage',
  MinOpposingAlliesInPlay = 'min-opposing-allies-in-play',
  MaxOwnAlliesInPlay = 'max-own-allies-in-play',
  SelfEnteredThisTurn = 'self-entered-this-turn',
  TurnNumberMin = 'turn-number-min',
  MoreOpposingAllies = 'more-opposing-allies',
  MoreOwnAllies = 'more-own-allies',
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
  OtherOwnAllies = 'other-own-allies',
  AllOpposingAllies = 'all-opposing-allies',
  AllOpposingLineage = 'all-opposing-lineage',
  AllAllies = 'all-allies',
  BearerPerOpposingAlly = 'bearer-per-opposing-ally',
  SelfPerOpposingAlly = 'self-per-opposing-ally',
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
}

export enum EMyloDuelAttackCondition {
  AllowEntryWithOwnLineage = 'allow-entry-with-own-lineage',
  RequireOpposingLineage = 'require-opposing-lineage',
  RequireOwnLineage = 'require-own-lineage',
  RequireWeapon = 'require-weapon',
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
}

export interface IMyloDuelOperationTargetConfig {
  readonly side: EMyloDuelTargetSide
  readonly area: EMyloDuelTargetArea
  readonly lineage: EMyloDuelLineage
  readonly flags: EMyloDuelTargetFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly lineageFlags?: EMyloDuelLineageFlags
  readonly minForce?: number
  readonly maxCost?: number
  readonly minCost?: number
  readonly cardNameKey?: string
}

export interface IMyloDuelCardFilterConfig {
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
  readonly kind: EMyloDuelConditionKind
  readonly lineage?: EMyloDuelLineage
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly zones?: EMyloDuelZoneFlags
  readonly side?: EMyloDuelTargetSide
  readonly count?: number
  readonly cardNameKey?: string
  readonly negated?: 1
}

export interface IMyloDuelCostConfig {
  readonly kind: EMyloDuelCostKind
  readonly amount: number
  readonly zones?: EMyloDuelZoneFlags
  readonly kindFlags?: EMyloDuelCardKindFlags
  readonly lineage?: EMyloDuelLineage
}

export interface IMyloDuelModeBranchConfig {
  readonly label: string
  readonly operations: readonly IMyloDuelOperationConfig[]
}

export interface IMyloDuelOperationConfig {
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
  readonly cardNameKey?: string
  readonly lineage: EMyloDuelLineage
}

export interface IMyloDuelCardConfig {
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
