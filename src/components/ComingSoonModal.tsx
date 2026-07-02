export type Soon = { title: string; body: string } | null

type Props = {
  soon: Soon
  onClose: () => void
}

export default function ComingSoonModal({ soon, onClose }: Props) {
  if (!soon) return null
  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-10 flex items-center justify-center bg-outline/35 p-6"
    >
      <div className="w-full max-w-[340px] rounded-[26px] border-x-[3px] border-b-[11px] border-t-[3px] border-outline bg-canvas px-[30px] pb-7 pt-8 text-center">
        <h2 className="mb-2.5 text-[26px] font-bold">{soon.title} — coming soon</h2>
        <p className="mb-6 text-[15px] font-medium leading-relaxed text-muted">
          {soon.body}
          <br />
          <br />
          For now, jump into <b className="text-outline">Mental Math</b>.
        </p>
        <button
          onClick={onClose}
          className="w-full rounded-[18px] border-x-[3px] border-b-[8px] border-t-[3px] border-outline bg-coral px-4 py-3.5 text-[17px] font-semibold text-outline transition-[transform,border] duration-75 active:translate-y-1 active:border-b-[4px]"
        >
          Got it — take me to Math
        </button>
      </div>
    </div>
  )
}
