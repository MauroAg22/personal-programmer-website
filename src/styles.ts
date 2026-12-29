export const container = "mx-auto w-full max-w-6xl px-6 lg:px-8"

export const section = "scroll-mt-16 py-20 sm:py-24 lg:py-28"

export const sectionBand = `${section} bg-band`

const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-[color,background-color,border-color,box-shadow,scale] duration-150 active:scale-[0.98]"

const btnOutline =
  "border border-border-strong bg-surface text-text shadow-card hover:border-accent-text hover:bg-raised hover:text-accent-text"

export const btnPrimary = `${btn} h-11 bg-btn-primary px-5 text-on-solid shadow-card hover:bg-accent-solid`

export const btnSecondary = `${btn} ${btnOutline} h-11 px-5`

export const btnCompact = `${btn} ${btnOutline} h-9 px-3.5`

export const btnIcon = `${btn} h-11 w-11 border border-border bg-surface text-text-muted shadow-card hover:border-accent-text hover:bg-raised hover:text-accent-text`

export const btnGhost = `${btn} h-10 w-10 text-text-subtle hover:bg-text/5 hover:text-accent-text`

export const panel = "rounded-xl border border-border bg-surface shadow-card"

export const panelGrid =
  "grid gap-px overflow-hidden rounded-xl border border-border bg-border shadow-card"

export const card = `${panel} transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-panel`

export const panelTitle = "text-base font-semibold text-text"

export const chip =
  "inline-flex items-center gap-1.5 rounded-md bg-well px-2.5 py-1 text-xs font-medium text-text-muted"

export const iconTile =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-well text-accent-text"

export const bullet = "h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
