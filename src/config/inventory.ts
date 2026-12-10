export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'unique'

export type ItemAction =
  | 'knit-quest'
  | 'library'
  | 'bass'
  | 'terminal'
  | 'energy'
  | 'final'

export interface InventoryItem {
  id: string
  slot: string
  name: string
  nameFr: string
  rarity: Rarity
  bonus: string
  description: string
  action: ItemAction
  actionLabel: string
}

/** Libellé affiché dans l’UI (toujours français). */
export function itemDisplayName(item: Pick<InventoryItem, 'name' | 'nameFr'>): string {
  return item.nameFr || item.name
}

export const rarityLabels: Record<Rarity, string> = {
  common: 'Commun',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
  unique: 'Inédit',
}

export const inventoryItems: InventoryItem[] = [
  {
    id: 'yarn',
    slot: '01',
    name: 'L’artefact de laine',
    nameFr: 'L’artefact de laine',
    rarity: 'rare',
    bonus: '+10 créativité',
    description:
      'Parce que le tricot, c’est finalement du développement avec de la laine. Des boucles, des instructions, des erreurs à corriger et parfois beaucoup de patience.',
    action: 'knit-quest',
    actionLabel: 'Lancer la quête tricot',
  },
  {
    id: 'knowledge',
    slot: '02',
    name: 'Le jeton de connaissance',
    nameFr: 'Le jeton de connaissance',
    rarity: 'rare',
    bonus: '+15 connaissance',
    description:
      'Un marque-page enchanté qui ouvre des portails vers d’autres civilisations, d’autres futurs, d’autres manières de voir le monde.',
    action: 'library',
    actionLabel: 'Ouvrir la bibliothèque',
  },
  {
    id: 'bass',
    slot: '03',
    name: 'Le kit d’initiation basse',
    nameFr: 'Le kit d’initiation basse',
    rarity: 'unique',
    bonus: 'Nouvelle compétence débloquée',
    description:
      'Médiator, accordeur imaginaire et une ligne de basse qui attend d’être jouée pour la première fois.',
    action: 'bass',
    actionLabel: 'Joueur de basse : niveau 01',
  },
  {
    id: 'developer',
    slot: '04',
    name: 'La relique développeur',
    nameFr: 'La relique développeur',
    rarity: 'epic',
    bonus: '+20 débogage',
    description:
      'Vestige de terminal vintage, bricolé entre deux cafés. Recèle des easter eggs absents de toute documentation.',
    action: 'terminal',
    actionLabel: 'Ouvrir le terminal',
  },
  {
    id: 'energy',
    slot: '05',
    name: 'La potion d’énergie',
    nameFr: 'La potion d’énergie',
    rarity: 'common',
    bonus: '+50 énergie',
    description:
      'À utiliser en cas de bug récalcitrant, de fatigue ou de manque d’inspiration. Effet secondaire : sourire garanti.',
    action: 'energy',
    actionLabel: 'Consommer (virtuellement)',
  },
  {
    id: 'secret',
    slot: '06',
    name: 'La quête secrète',
    nameFr: 'La quête secrète',
    rarity: 'legendary',
    bonus: '???',
    description: 'Tu as trouvé le passage secret. Explore d’abord tout l’inventaire pour révéler la suite.',
    action: 'final',
    actionLabel: 'Accéder à la quête finale',
  },
]