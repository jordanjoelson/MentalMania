import { Link } from 'react-router-dom'

// Stub — Percentages page (docs + games) lands in a later PR. See mockups/topic.html.
export default function Topic() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 py-6">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/math"
          className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border-[3px] border-outline bg-white text-[22px] no-underline"
        >
          ←
        </Link>
        <h1 className="text-[32px] font-bold">Percentages</h1>
      </div>
      <p className="text-muted">Learn + Play sections coming in a later PR.</p>
      <Link to="/math/percentages/play" className="mt-4 font-semibold text-teal">
        Play →
      </Link>
    </div>
  )
}
