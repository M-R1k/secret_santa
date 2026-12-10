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
  className: 'Développeur créatif',
  specialization: 'Explorateur multidisciplinaire',
  titleFlavor: 'Quête principale : développeur, quêtes secondaires : illimitées',
  skills: [
    {
      id: 'dev',
      label: 'Développement',
      labelEn: 'compétence clé',
      level: 88,
      max: 100,
      status: 'main',
      flavor: 'Stack overflow ? Plutôt stack qui déborde d’idées.',
    },
    {
      id: 'knit',
      label: 'Tricot',
      labelEn: 'compétence active',
      level: 64,
      max: 100,
      status: 'active',
      flavor: 'Boucles propres, patience épique.',
    },
    {
      id: 'read',
      label: 'Lecture',
      labelEn: 'en cours',
      level: 52,
      max: 100,
      status: 'progress',
      flavor: 'XP en cours : file d’attente de mondes en attente.',
    },
    {
      id: 'bass',
      label: 'Basse',
      labelEn: 'verrouillée',
      level: 8,
      max: 100,
      status: 'locked',
      flavor: 'Compétence à débloquer : le butin est dans la boîte n°3.',
    },
    {
      id: 'curiosity',
      label: 'Curiosité',
      labelEn: 'max',
      level: 100,
      max: 100,
      status: 'max',
      flavor: 'Stat cachée déjà au plafond. Pas de nerf possible.',
    },
  ] satisfies Skill[],
}