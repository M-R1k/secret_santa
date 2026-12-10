import { motion, useReducedMotion } from 'framer-motion'
import { playerProfile, type Skill } from '../config/player'
import { fadeUp, springBouncy, springSoft, staggerContainer } from '../utils/motionPresets'
import { PixelAvatar } from './illustrations/ItemIllustrations'
import { RpgPanel } from './ui/RpgPanel'

function SkillBar({ skill, bassUnlocked }: { skill: Skill; bassUnlocked: boolean }) {
  const reduced = useReducedMotion()
  const level = skill.id === 'bass' && bassUnlocked ? Math.max(skill.level, 25) : skill.level
  const statusLabel = {
    main: '★ Principale',
    active: 'Activée',
    progress: 'En cours',
    locked: 'À débloquer',
    max: 'MAX',
  }[skill.id === 'bass' && bassUnlocked ? 'progress' : skill.status]

  return (
    <motion.div variants={fadeUp} role="group" aria-label={`${skill.label}, ${level} sur ${skill.max}`}>
      <div className="flex flex-col gap-0.5 mb-1.5 sm:flex-row sm:justify-between sm:items-baseline">
        <span className="text-sm font-bold text-deep">
          {skill.label}
          <span className="text-forest font-normal text-xs ml-1">{skill.labelEn}</span>
        </span>
        <span className="text-xs text-forest-dark font-[family-name:var(--font-pixel)] font-bold">
          {statusLabel}
        </span>
      </div>
      <div className="h-3.5 rpg-border-inset bg-white/70 overflow-hidden rounded-md">
        <motion.div
          className="h-full progress-vivid"
          initial={reduced ? { width: `${level}%` } : { width: 0 }}
          animate={{ width: `${level}%` }}
          transition={reduced ? { duration: 0 } : { ...springBouncy, delay: 0.15 }}
        />
      </div>
      <p className="text-xs text-deep/75 mt-1.5 leading-relaxed">{skill.flavor}</p>
    </motion.div>
  )
}

export function PlayerProfile({ bassUnlocked }: { bassUnlocked: boolean }) {
  const reduced = useReducedMotion()

  return (
    <RpgPanel parchment className="p-4 sm:p-6 overflow-hidden">
      <motion.div
        className="flex gap-4 items-center sm:items-start"
        initial={reduced ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={springSoft}
      >
        <motion.div
          className="rpg-border p-1 bg-white/80 shrink-0 rounded-md overflow-hidden"
          initial={reduced ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={springBouncy}
        >
          <PixelAvatar className="w-20 h-20 sm:w-28 sm:h-28 rounded-sm" />
        </motion.div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] text-kraft font-[family-name:var(--font-pixel)] uppercase font-bold">
            Fiche personnage
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-forest leading-tight">{playerProfile.name}</h2>
          <p className="text-sm text-deep font-medium">{playerProfile.className}</p>
          <p className="text-xs text-ember mt-1 font-semibold leading-snug">{playerProfile.specialization}</p>
        </div>
      </motion.div>
      <motion.div
        className="mt-6 space-y-4 border-t-2 border-kraft/50 pt-4"
        variants={staggerContainer}
        initial={reduced ? false : 'hidden'}
        animate="visible"
      >
        <motion.h3
          variants={fadeUp}
          className="text-sm font-bold text-forest font-[family-name:var(--font-pixel)]"
        >
          Compétences
        </motion.h3>
        {playerProfile.skills.map((s) => (
          <SkillBar key={s.id} skill={s} bassUnlocked={bassUnlocked} />
        ))}
      </motion.div>
    </RpgPanel>
  )
}