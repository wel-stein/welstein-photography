import { getPhoto } from '../data/stories'

// sizes: how wide the photo is shown, so phones download a smaller copy.
// wide: number of a landscape photo to show instead from tablet width up.
export default function Photo({ folder, number, wide, alt, sizes = '100vw', priority = false, focus, className = '' }) {
  const { src, srcSet, width, height } = getPhoto(folder, number)
  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      // Lowercase: React 18 does not know the camelCase name
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      style={focus && { '--focus': focus }}
      className={`${focus ? 'object-[var(--focus)]' : ''} ${wide ? 'md:object-center' : ''} ${className}`}
    />
  )
  if (!wide) return img
  return (
    <picture className="contents">
      <source media="(min-width: 768px)" srcSet={getPhoto(folder, wide).srcSet} sizes={sizes} />
      {img}
    </picture>
  )
}
