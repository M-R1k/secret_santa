export type SkillStatus = 'main' | 'active' | 'progress' | 'locked' | 'max'

export interface Skill {
  id: string
  label: string
  labelEn: string
  level: number
  max: number
  status: SkillStatus
  flavor: string
}

export const playerProfile = {
  name: 'Malick',
  className: 'Creative Developer',
  specialization: 'Multidisciplinary Explorer',
  titleFlavor: 'Main quest: Developer · Side quests: Unlimited',
  skills: [
    {
      id: 'dev',
      label: 'Développement',
      labelEn: 'Core skill',
      level: 88,
      max: 100,
      status: 'main',
      flavor: 'Stack overflow ? Plutôt stack qui déborde d’idées.',
    },
    {
      id: 'knit',
      label: 'Tricot',
      labelEn: 'Active skill',
      level: 64,
      max: 100,
      status: 'active',
      flavor: 'Boucles propres, patience épique.',
    },
    {
      id: 'read',
      label: 'Lecture',
      labelEn: 'In progress',
      level: 52,
      max: 100,
      status: 'progress',
      flavor: 'XP en cours — file d’attente de mondes en attente.',
    },
    {
      id: 'bass',
      label: 'Basse',
      labelEn: 'Locked',
      level: 8,
      max: 100,
      status: 'locked',
      flavor: 'Compétence à débloquer — le loot est dans la boîte n°3.',
    },
    {
      id: 'curiosity',
      label: 'Curiosité',
      labelEn: 'MAX',
      level: 100,
      max: 100,
      status: 'max',
      flavor: 'Stat cachée déjà au plafond. Pas de nerf possible.',
    },
  ] satisfies Skill[],
}