import { getPhoto } from '../data/stories'

// sizes: how wide the photo is shown, so phones download the small copy
export default function Photo({ folder, number, alt, sizes = '100vw', priority = false, focus, className = '' }) {
  const { small, large, width, height } = getPhoto(folder, number)
  return (
    <img
      src={large}
      srcSet={`${small} 800w, ${large} 1600w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={focus && { objectPosition: focus }}
      className={className}
    />
  )
}
