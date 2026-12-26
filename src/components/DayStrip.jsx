import { useEffect, useRef, useState } from 'react'
import { getPhoto } from '../data/stories'
import Photo from './Photo'

// One wedding day, morning to night, told with photos from different weddings
const day = [
  { folder: 'chan-hwen-wedding', number: 1, label: 'The dress' },
  { folder: 'vince-carmen-wedding', number: 6, label: 'The brush', focus: '60% 50%' },
  { folder: 'song-fong-hui-hoon-wedding', number: 5, label: 'The parents' },
  { folder: 'anyau-zen-wedding', number: 7, label: 'The send-off' },
  { folder: 'yin-xuan-yong-shen-wedding', number: 4, label: 'The drive' },
  { folder: 'zack-yih-wedding', number: 11, label: 'The gang', focus: '40% 50%' },
  { folder: 'keng-long-alice-wedding', number: 4, label: 'The entrance', focus: '58% 50%' },
  { folder: 'vince-carmen-wedding', number: 13, label: 'The cake', focus: '40% 50%' },
]

export default function DayStrip() {
  const strip = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = () => {
    const { scrollLeft, scrollWidth, clientWidth } = strip.current
    setAtStart(scrollLeft < 8)
    setAtEnd(scrollLeft > scrollWidth - clientWidth - 8)
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const move = (direction) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.current.scrollBy({ left: direction * strip.current.clientWidth * 0.7, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div
        ref={strip}
        onScroll={update}
        role="region"
        aria-label="A wedding day in photos"
        tabIndex={0}
        className="strip mt-10 flex snap-x snap-proximity gap-3 overflow-x-auto px-edge md:mt-16 md:gap-5"
      >
        {day.map(({ folder, number, label, focus }) => {
          const { width, height } = getPhoto(folder, number)
          return (
            <figure key={label} className="shrink-0 snap-center">
              <div
                className="h-[62svh] max-w-[84vw] overflow-hidden md:h-[72svh] md:max-w-none"
                style={{ aspectRatio: width / height }}
              >
                <Photo
                  folder={folder}
                  number={number}
                  alt={label}
                  focus={focus}
                  sizes="(min-width: 768px) 100svh, 93svh"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 italic">{label}</figcaption>
            </figure>
          )
        })}
      </div>
      {/* Phones swipe; a mouse needs something to click */}
      <div className="mt-6 hidden justify-end gap-3 px-edge md:flex">
        <ArrowButton label="Earlier in the day" path="m9 1-7 7 7 7" disabled={atStart} onClick={() => move(-1)} />
        <ArrowButton label="Later in the day" path="m2 1 7 7-7 7" disabled={atEnd} onClick={() => move(1)} />
      </div>
    </>
  )
}

// aria-disabled, not disabled: reaching the end must not drop keyboard focus
function ArrowButton({ label, path, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="press grid h-12 w-12 place-items-center border border-muted hover:bg-paper hover:text-night aria-disabled:pointer-events-none aria-disabled:opacity-40"
    >
      <svg viewBox="0 0 11 16" aria-hidden="true" className="h-4 fill-none stroke-current stroke-[1.5]">
        <path d={path} />
      </svg>
    </button>
  )
}
