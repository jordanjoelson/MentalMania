import { Link } from 'react-router-dom'

// Stub — the problem-focused game screen + percentages engine land in a later PR.
// See mockups/drill.html.
export default function Game() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 py-6">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/math/percentages"
          className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border-[3px] border-outline bg-white text-[22px] no-underline"
        >
          ←
        </Link>
        <h1 className="text-[32px] font-bold">Sprint</h1>
      </div>
      <p className="text-muted">The game screen and percentages engine land in a later PR.</p>
    </div>
  )
}
