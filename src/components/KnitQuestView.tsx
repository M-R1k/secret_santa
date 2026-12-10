import { ModalShell } from './ui/ModalShell'
import { RpgButton } from './ui/RpgButton'

interface KnitQuestViewProps {
  open: boolean
  onClose: () => void
  accepted: boolean
  onAccept: () => void
}

export function KnitQuestView({ open, onClose, accepted, onAccept }: KnitQuestViewProps) {
  return (
    <ModalShell open={open} onClose={onClose} title="Quête annexe : l’artefact de laine">
      <div className="space-y-4 text-sm text-deep">
        <p className="font-[family-name:var(--font-pixel)] text-forest text-xs">JOURNAL DE QUÊTE MIS À JOUR</p>
        <p>
          <strong>Mission :</strong> relier deux mailles du quotidien, code et laine, sans maille qui tombe.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-deep/90">
          <li>Choisir un motif simple (écharpe = boucle while infinie acceptable).</li>
          <li>Compter tes rangs comme des lignes de commit.</li>
          <li>
            Si erreur : <code className="bg-deep/10 px-1 text-xs">git revert</code> n’existe pas, il faut défaire
            calmement.
          </li>
        </ul>
        <p className="italic text-deep/70">
          Récompense : +10 créativité, buff « patience » pendant les revues de code.
        </p>
        {!accepted ? (
          <RpgButton className="w-full" onClick={onAccept}>
            Accepter la quête
          </RpgButton>
        ) : (
          <p className="text-center text-forest font-bold text-xs tracking-wider">QUÊTE ACCEPTÉE ✓</p>
        )}
      </div>
    </ModalShell>
  )
}