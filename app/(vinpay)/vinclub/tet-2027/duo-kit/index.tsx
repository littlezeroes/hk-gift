"use client"

import type { ComponentProps, ReactNode } from "react"
import { BookOpen, Check, NotebookText, Star, Trophy } from "lucide-react"
import { Button } from "@vsp-dls/payment-button"

/* Adapted from sanidhyy/duolingo-clone (MIT), pinned source and license in upstream/.
 * The source's 70px lesson nodes, 8px press depth and unit-banner composition
 * are rendered through the existing VSP Button primitive and semantic tokens.
 */
export function DuoAction({ children, className = "", ...props }: ComponentProps<typeof Button>) {
  return <Button {...props} variant="primary" className={`dk-action rounded-14 ${className}`}>{children}</Button>
}

export function DuoUnitBanner({ chapter, title, onOpen }: { chapter: string; title: string; onOpen: () => void }) {
  return <div className="dk-unit rounded-14"><div><span>{chapter}</span><h1>{title}</h1></div><Button variant="secondary" className="dk-unit-menu" aria-label="Chọn cửa Tết" onClick={onOpen}><NotebookText size={24}/></Button></div>
}

export function DuoLessonNode({ kind = 0, current, done, locked, className = "", ...props }: ComponentProps<typeof Button> & { kind?: number; current?: boolean; done?: boolean; locked?: boolean }) {
  const Icon = done ? Check : kind === 1 ? BookOpen : kind === 2 ? Trophy : Star
  return <Button {...props} variant="secondary" disabled={locked || props.disabled} className={`dk-node ${current ? "is-current" : ""} ${done ? "is-done" : ""} ${locked ? "is-locked" : ""} ${className}`}><Icon size={31} strokeWidth={done ? 4 : 2.5} fill={done ? "none" : "currentColor"}/></Button>
}

export function DuoCounter({ icon, value, tone, label, onClick }: { icon: ReactNode; value: ReactNode; tone: string; label: string; onClick: () => void }) {
  return <Button variant="secondary" className={`dk-counter dk-tone-${tone}`} aria-label={label} onClick={onClick}>{icon}<strong>{value}</strong></Button>
}
