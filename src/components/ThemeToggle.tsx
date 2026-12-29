import { useEffect, useState } from "react"
import { THEME_CHANGE_EVENT } from "../theme"
import { Monitor, Moon, Sun } from "./icons"

type Theme = "system" | "light" | "dark"

function getStoredTheme(): Theme {
  const stored = window.localStorage.getItem("theme")
  return stored === "light" || stored === "dark" ? stored : "system"
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  const next = theme === "system" ? null : theme

  const swap = () => {
    if (next) {
      root.setAttribute("data-theme", next)
    } else {
      root.removeAttribute("data-theme")
    }
    window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT))
  }

  // En la carga inicial el tema ya está puesto: el fundido es solo para cambios
  const animate =
    root.getAttribute("data-theme") !== next &&
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (!animate) {
    swap()
    return
  }

  root.classList.add("theme-switching")
  const transition = document.startViewTransition(swap)
  // Un segundo clic rápido cancela el fundido anterior; no es un error
  transition.ready.catch(() => {})
  transition.finished.finally(() => root.classList.remove("theme-switching"))
}

const OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "system", label: "Tema del sistema", Icon: Monitor },
  { value: "light", label: "Tema claro", Icon: Sun },
  { value: "dark", label: "Tema oscuro", Icon: Moon },
]

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme())

  useEffect(() => {
    applyTheme(theme)
    window.localStorage.setItem("theme", theme)
  }, [theme])

  return (
    <div
      role="group"
      aria-label="Tema de color"
      className="inline-flex h-9 items-center rounded-lg bg-well p-0.5 ring-1 ring-border ring-inset"
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-label={label}
          aria-pressed={theme === value}
          title={label}
          className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:text-accent-text ${
            theme === value
              ? "bg-raised text-text shadow-card ring-1 ring-border"
              : "text-text-subtle"
          }`}
        >
          <Icon className="h-3.75 w-3.75" />
        </button>
      ))}
    </div>
  )
}

export default ThemeToggle
