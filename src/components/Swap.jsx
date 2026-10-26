// Renders the desktop copy, or the shorter mobile copy from the 390px design (`m`).
export default function Swap({ d, m }) {
  if (!m || m === d) return d
  return (
    <>
      <span className="d-only">{d}</span>
      <span className="m-only">{m}</span>
    </>
  )
}
