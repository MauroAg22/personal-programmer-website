import { chip, container, section } from "../styles"
import Reveal from "./Reveal"
import SectionHeader from "./SectionHeader"
import { ArrowUpRight } from "./icons"

interface Proyecto {
  titulo: string
  estado: { label: string; color: string }
  descripcion: string
  stack: string[]
  cover: React.ReactNode
  enlaces: { label: string; href: string; disabled?: boolean }[]
  nota?: string
}

const PROYECTOS: Proyecto[] = [
  {
    titulo: "Portal TI",
    estado: { label: "Uso interno · En desarrollo", color: "bg-emerald-500" },
    descripcion:
      "Portal general de Sistemas que centraliza la mesa de ayuda, las redes de la empresa y el entorno Microsoft 365, con ingreso mediante las cuentas de Active Directory. El equipo ya lo usa y sigue sumando funciones.",
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Active Directory",
    ],
    cover: (
      <img
        src="/img/projects/portal-ti.webp"
        alt="Captura de pantalla de Portal TI, el portal general de Sistemas de Grupo Slots"
        loading="lazy"
        className="h-full w-full object-cover object-top-left"
      />
    ),
    enlaces: [],
    nota: "Código en el GitLab interno de la empresa",
  },
  {
    titulo: "Generador de Firmas",
    estado: { label: "Uso interno", color: "bg-emerald-500" },
    descripcion:
      "Herramienta institucional con la que el equipo de Soporte de Grupo Slots emite firmas de correo homologadas, con el formato y la identidad de cada unidad de negocio.",
    stack: ["HTML", "CSS", "JavaScript", "JSON"],
    cover: (
      <img
        src="/img/projects/firma-slots.webp"
        alt="Captura de pantalla del Generador de Firmas de Grupo Slots"
        loading="lazy"
        className="h-full w-full object-cover object-top-left"
      />
    ),
    enlaces: [],
    nota: "Código en el GitLab interno de la empresa",
  },
  {
    titulo: "Instalador EXE Corporativo",
    estado: { label: "Uso interno", color: "bg-emerald-500" },
    descripcion:
      "Instalador que deja un equipo nuevo listo para trabajar: instala en silencio todo el software estándar de la empresa, deja configurada la asistencia remota y da de alta el equipo en la base de datos. Redujo un 60 % el tiempo de puesta a punto.",
    stack: ["InnoSetup", "CMD", "Silent install"],
    cover: (
      <img
        src="/img/projects/setup-soporte-ti.webp"
        alt="Captura de pantalla del Instalador EXE Corporativo de Grupo Slots"
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    ),
    enlaces: [],
    nota: "Código en el GitLab interno de la empresa",
  },
]

function Proyectos() {
  return (
    <section id="proyectos" className={section}>
      <div className={container}>
        <Reveal>
          <SectionHeader
            eyebrow="Trabajo destacado"
            title="Herramientas que resuelven problemas reales"
            lead="Tres herramientas que se usan hoy dentro de la empresa. El portal, además, sigue en desarrollo y suma funciones de forma constante."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROYECTOS.map((proyecto, index) => (
            <Reveal key={proyecto.titulo} className="h-full" delay={index * 80}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition hover:border-card-hover hover:shadow-panel">
                <div className="h-44 overflow-hidden border-b border-border">
                  {proyecto.cover}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-text-subtle uppercase">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${proyecto.estado.color}`}
                      aria-hidden="true"
                    />
                    {proyecto.estado.label}
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold text-text">
                    {proyecto.titulo}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-text-muted">
                    {proyecto.descripcion}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {proyecto.stack.map((tech) => (
                      <span key={tech} className={chip}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
                    {proyecto.enlaces.map((enlace) =>
                      enlace.disabled ? (
                        <span
                          key={enlace.href}
                          aria-disabled="true"
                          title="Próximamente"
                          className="inline-flex cursor-not-allowed items-center gap-1 text-sm font-semibold text-text-subtle"
                        >
                          {enlace.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      ) : (
                        <a
                          key={enlace.href}
                          href={enlace.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-text transition-colors hover:text-accent-text"
                        >
                          {enlace.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ),
                    )}
                    {proyecto.nota && (
                      <span className="text-xs text-text-subtle">
                        {proyecto.nota}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Proyectos
