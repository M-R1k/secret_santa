import { motion, useReducedMotion } from 'framer-motion'
import { playerProfile, type Skill } from '../config/player'
import { PixelAvatar } from './illustrations/ItemIllustrations'
import { RpgPanel } from './ui/RpgPanel'

function SkillBar({ skill, bassUnlocked }: { skill: Skill; bassUnlocked: boolean }) {
  const reduced = useReducedMotion()
  const level = skill.id === 'bass' && bassUnlocked ? Math.max(skill.level, 25) : skill.level
  const statusLabel = {
    main: '★ Principale',
    active: 'Active',
    progress: 'En progression',
    locked: 'À débloquer',
    max: 'MAX',
  }[skill.id === 'bass' && bassUnlocked ? 'progress' : skill.status]

  return (
    <div className="block" role="group" aria-label={`${skill.label}, ${level} sur ${skill.max}`}>
      <div className="flex justify-between items-baseline gap-2 mb-1">
        <span className="text-sm font-semibold text-deep">
          {skill.label}
          <span className="text-kraft font-normal text-xs ml-1">{skill.labelEn}</span>
        </span>
        <span className="text-xs text-forest/80 font-[family-name:var(--font-pixel)]">{statusLabel}</span>
      </div>
      <div className="h-3 rpg-border-inset bg-parchment overflow-hidden rounded-sm">
        <motion.div
          className="h-full bg-gradient-to-r from-forest to-gold"
          initial={reduced ? { width: `${level}%` } : { width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: reduced ? 0 : 0.8, delay: 0.1 }}
        />
      </div>
      <p className="text-xs text-deep/70 mt-1 italic">{skill.flavor}</p>
    </div>
  )
}

export function PlayerProfile({ bassUnlocked }: { bassUnlocked: boolean }) {
  return (
    <RpgPanel parchment className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div className="flex flex-col items-center sm:items-start gap-2">
          <div className="rpg-border p-1 bg-deep/5">
            <PixelAvatar className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs text-kraft font-[family-name:var(--font-pixel)] uppercase">Character sheet</p>
            <h2 className="text-2xl font-bold text-forest">{playerProfile.name}</h2>
            <p className="text-sm text-deep/90">{playerProfile.className}</p>
            <p className="text-xs text-gold mt-1">{playerProfile.specialization}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-4 border-t-2 border-kraft/30 pt-4">
        <h3 className="text-sm font-bold text-forest font-[family-name:var(--font-pixel)]">Skills</h3>
        {playerProfile.skills.map((s) => (
          <SkillBar key={s.id} skill={s} bassUnlocked={bassUnlocked} />
        ))}
      </div>
    </RpgPanel>
  )
}