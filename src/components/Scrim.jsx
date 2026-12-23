// Darkens the top and bottom of a photo so the menu and the title stay readable on bright ones.
// menu: the menu sits on this photo. low: the text only touches the bottom edge.
export default function Scrim({ menu = true, low = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {menu && <div className="absolute inset-x-0 top-0 h-96 bg-[linear-gradient(to_bottom,rgb(13_12_12/.8),rgb(13_12_12/.66)_22%,rgb(13_12_12/.4)_45%,rgb(13_12_12/.15)_72%,transparent)]" />}
      <div className={`absolute inset-x-0 bottom-0 ${low ? 'h-1/3' : 'h-4/5'} bg-[linear-gradient(to_top,rgb(13_12_12),rgb(13_12_12/.72)_35%,rgb(13_12_12/.55)_55%,rgb(13_12_12/.2)_80%,transparent)]`} />
    </div>
  )
}
