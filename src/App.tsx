import { useEffect, useRef, useState, type ReactNode } from 'react'

const navItems = [
  { href: '#about', label: 'ABOUT' },
  { href: '#work', label: 'WORK' },
  { href: '#contact', label: 'CONTACT' },
] as const

const services = ['DESIGN', 'WEB', 'VJ'] as const

function FadeUp({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${className} ${visible ? 'animate-fade-up' : 'opacity-0'}`}
    >
      {children}
    </div>
  )
}

export default function App() {
  const year = new Date().getFullYear()

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between gap-4 bg-gradient-to-b from-paper/92 to-transparent px-[clamp(1.25rem,4vw,2.5rem)] py-5">
        <a
          href="#top"
          className="text-[0.85rem] font-semibold tracking-[0.08em] text-ink"
        >
          RangerWorks
        </a>
        <nav className="flex gap-4 text-[0.72rem] font-medium tracking-[0.16em] sm:gap-6" aria-label="メイン">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted transition-colors duration-250 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto flex min-h-svh w-[min(100%-2*clamp(1.25rem,4vw,2.5rem),56rem)] flex-col items-start justify-center gap-5 py-16 pt-24">
          <h1 className="animate-fade-in font-display text-[clamp(3.2rem,12vw,7.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
            RangerWorks
          </h1>
          <p className="animate-fade-in animation-delay-150 text-[clamp(0.8rem,1.5vw,0.95rem)] font-medium tracking-[0.28em] text-muted opacity-0">
            DESIGN / WEB / VJ
          </p>
        </section>

        <section id="about" className="border-t border-line px-[clamp(1.25rem,4vw,2.5rem)] py-[clamp(4rem,12vw,7rem)]">
          <FadeUp className="mx-auto w-[min(100%,56rem)]">
            <h2 className="mb-6 text-[0.72rem] font-medium tracking-[0.2em] text-muted">
              ABOUT
            </h2>
            <p className="max-w-xl text-[clamp(1rem,2vw,1.15rem)] leading-[1.85] text-ink">
              RangerWorks is a creative practice by Shinji Akiyama.
              <br />
              Design, web, and visual performance.
            </p>
          </FadeUp>
        </section>

        <section id="work" className="border-t border-line px-[clamp(1.25rem,4vw,2.5rem)] py-[clamp(4rem,12vw,7rem)]">
          <FadeUp className="mx-auto w-[min(100%,56rem)]">
            <h2 className="mb-6 text-[0.72rem] font-medium tracking-[0.2em] text-muted">
              WORK
            </h2>
            <ul className="m-0 list-none p-0">
              {services.map((service) => (
                <li
                  key={service}
                  className="border-b border-line py-[1.35rem] font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.1] tracking-[0.02em] text-ink first:border-t"
                >
                  {service}
                </li>
              ))}
            </ul>
          </FadeUp>
        </section>

        <section id="contact" className="border-t border-line px-[clamp(1.25rem,4vw,2.5rem)] py-[clamp(4rem,12vw,7rem)]">
          <FadeUp className="mx-auto w-[min(100%,56rem)]">
            <h2 className="mb-6 text-[0.72rem] font-medium tracking-[0.2em] text-muted">
              CONTACT
            </h2>
            <a
              href="mailto:shinjiranger@gmail.com"
              className="inline-block border-b border-line text-[clamp(1rem,2.4vw,1.35rem)] font-medium tracking-[0.04em] text-ink transition-[border-color] duration-250 hover:border-ink"
            >
              shinjiranger@gmail.com
            </a>
          </FadeUp>
        </section>
      </main>

      <footer className="border-t border-line px-[clamp(1.25rem,4vw,2.5rem)] py-8 pb-10">
        <p className="mx-auto w-[min(100%,56rem)] text-[0.72rem] tracking-[0.08em] text-muted">
          &copy; {year} RangerWorks
        </p>
      </footer>
    </>
  )
}
