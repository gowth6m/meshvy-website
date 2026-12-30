import { cn } from "@/lib/utils"

import { LAB_ICONS, type LabName } from "./lab-icons.data"

export type { LabName }

// A lab's or a CLI's own logo. The markup is fixed and ships with the site,
// so setting it as HTML carries nothing from outside.
export default function LabIcon({
  name,
  className,
}: {
  name: LabName
  className?: string
}) {
  const icon = LAB_ICONS[name]
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={icon.mono ? "currentColor" : undefined}
      fillRule={icon.evenOdd ? "evenodd" : undefined}
      className={cn("size-6 shrink-0", className)}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  )
}

// A logo on a rounded square, the way an app icon sits in the Dock: one step
// up from the page, on a hairline.
export function LabTile({
  name,
  className,
  iconClassName,
  style,
}: {
  name: LabName
  className?: string
  iconClassName?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      style={style}
      className={cn(
        "inline-flex size-16 items-center justify-center rounded-[28%] border border-hair bg-panel text-ink shadow-[0_18px_40px_-18px_var(--shadow-color)]",
        className
      )}
    >
      <LabIcon name={name} className={cn("size-[46%]", iconClassName)} />
    </span>
  )
}
