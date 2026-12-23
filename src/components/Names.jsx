// Sets the "&" between two names in italic, and never breaks a line inside a name
export default function Names({ children }) {
  const [first, second] = children.split(' & ')
  if (!second) return children
  return (
    <>
      <span className="whitespace-nowrap">{first}</span> <i>&amp;</i> <span className="whitespace-nowrap">{second}</span>
    </>
  )
}
