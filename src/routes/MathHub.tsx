import { Link } from 'react-router-dom'

// Stub — full Math hub (topic list) lands in the next PR. See mockups/math-hub.html.
export default function MathHub() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 py-6">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/"
          className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border-[3px] border-outline bg-white text-[22px] no-underline"
        >
          ←
        </Link>
        <h1 className="text-[32px] font-bold">Mental Math</h1>
      </div>
      <p className="text-muted">Topic list coming in the next PR.</p>
      <Link to="/math/percentages" className="mt-4 font-semibold text-teal">
        Percentages →
      </Link>
    </div>
  )
}
