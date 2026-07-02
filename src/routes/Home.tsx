import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BookIcon, CalculatorIcon, GearIcon, MusicIcon, ShapesIcon } from '../components/Icons'
import ComingSoonModal, { type Soon } from '../components/ComingSoonModal'

type Ghost = { title: string; body: string; icon: ReactNode }

const GHOSTS: Ghost[] = [
  {
    title: 'Mental Meanings',
    body: 'Vocabulary, roots & prefixes, spelling, and language flashcards.',
    icon: <BookIcon className="h-6 w-6" />,
  },
  {
    title: 'Mental Music',
    body: 'Note & interval recognition, key signatures, reading notation.',
    icon: <MusicIcon className="h-6 w-6" />,
  },
  {
    title: 'Mental Mazes',
    body: 'Sequences, analogies, odd-one-out, and logic drills.',
    icon: <ShapesIcon className="h-6 w-6" />,
  },
]

const label = 'mb-3 ml-1 text-left text-[13px] font-semibold uppercase tracking-wider text-outline/55'

export default function Home() {
  const [soon, setSoon] = useState<Soon>(null)

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 pb-11 pt-8 text-center">
      <h1 className="mt-2 text-[64px] font-bold leading-none tracking-[-2px]">
        Mental<span className="text-coral">Mania</span>
      </h1>
      <p className="mb-6 mt-2.5 text-[17px] font-medium text-muted">
        Train your brain. Lightning fast.
      </p>

      <p className={label}>Start training</p>
      <Link to="/math" className="no-underline">
        <button className="flex min-h-[128px] w-full items-center gap-5 rounded-[24px] border-x-[3px] border-b-[11px] border-t-[3px] border-outline bg-coral px-6 py-5 text-left text-[30px] font-semibold text-outline transition-[transform,border] duration-75 active:translate-y-[7px] active:border-b-[4px]">
          <span className="shrink-0">
            <CalculatorIcon className="h-10 w-10" />
          </span>
          <span>
            Mental Math
            <span className="mt-1 block text-sm font-medium opacity-80">
              Percentages, estimation, number systems…
            </span>
          </span>
          <span className="ml-auto text-[34px]">→</span>
        </button>
      </Link>

      <p className={`${label} mt-6`}>More worlds — coming soon</p>
      <div className="flex flex-col gap-3">
        {GHOSTS.map((g) => (
          <button
            key={g.title}
            onClick={() => setSoon({ title: g.title, body: g.body })}
            className="flex w-full items-center gap-4 rounded-[14px] border-[3px] border-outline bg-transparent px-5 py-4 text-left text-[19px] font-semibold text-outline opacity-60 transition hover:opacity-90 active:translate-y-0.5"
          >
            <span className="shrink-0">{g.icon}</span>
            <span>{g.title}</span>
            <span className="ml-auto rounded-full border-2 border-outline px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
              Soon
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-[20px] flex-1" />

      <button
        onClick={() =>
          setSoon({
            title: 'Settings',
            body: 'Profile, sound, difficulty defaults, and your data.',
          })
        }
        className="mt-2 inline-flex items-center gap-2 self-center rounded-full border-[3px] border-outline bg-white px-6 py-2.5 text-base font-semibold transition active:translate-y-0.5"
      >
        <GearIcon className="h-[18px] w-[18px]" />
        Settings
      </button>

      <ComingSoonModal soon={soon} onClose={() => setSoon(null)} />
    </div>
  )
}
