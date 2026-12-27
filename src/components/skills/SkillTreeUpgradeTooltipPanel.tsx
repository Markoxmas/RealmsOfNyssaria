type SkillTreeUpgradeTooltipPanelProps = {
  skillName: string
  description: string
  requirementText?: string
}

export function SkillTreeUpgradeTooltipPanel({
  skillName,
  description,
  requirementText,
}: SkillTreeUpgradeTooltipPanelProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="font-serif text-base text-amber-50">{skillName}</p>
      <p className="text-sm text-stone-400">Upgrade</p>
      <p className="text-sm text-stone-300">{description}</p>
      {requirementText ? <p className="text-sm text-red-400">{requirementText}</p> : null}
    </div>
  )
}
