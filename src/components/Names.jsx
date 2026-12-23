// Sets the "&" between two names in italic
export default function Names({ children }) {
  const [first, second] = children.split(' & ')
  if (!second) return children
  return (
    <>
      {first} <i>&amp;</i> {second}
    </>
  )
}
