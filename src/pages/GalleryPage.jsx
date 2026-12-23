import { useState } from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import StoryCard from '../components/StoryCard'
import { stories } from '../data/stories'
import usePageTitle from '../usePageTitle'

const filters = [
  { label: 'All', test: () => true },
  { label: 'Weddings', test: (s) => !s.portrait },
  { label: 'Portraits', test: (s) => s.portrait },
]

// Five placements that repeat down the page
const slots = [
  { className: 'md:col-span-7 md:-ml-edge', captionClass: 'px-edge', frame: 'aspect-[4/5] md:aspect-[3/2]', sizes: '(min-width: 768px) 60vw, 100vw' },
  { className: 'ml-[18vw] md:ml-0 md:col-span-4 md:col-start-9 md:mt-40', captionClass: '', frame: 'aspect-[3/4]', sizes: '(min-width: 768px) 32vw, 82vw' },
  { className: 'md:col-span-4 md:col-start-2 md:-mt-16', frame: 'aspect-[4/5]', sizes: '(min-width: 768px) 32vw, 100vw' },
  { className: 'md:col-span-7 md:col-start-6 md:-mr-edge md:ml-8 md:mt-24', frame: 'aspect-[4/5] md:aspect-[3/2]', sizes: '(min-width: 768px) 60vw, 100vw' },
  { className: 'md:col-span-12 md:-mx-edge', captionClass: 'px-edge', frame: 'aspect-[4/5] md:aspect-[2/1]', sizes: '100vw' },
]

export default function GalleryPage() {
  const [active, setActive] = useState(0)
  usePageTitle('Gallery')

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="pb-24 pt-28 md:pb-40 md:pt-44">
        <h1 tabIndex={-1} className="sr-only">Gallery</h1>
        <div className="mb-10 flex flex-wrap gap-x-5 px-edge md:mb-20 md:gap-x-12">
          {filters.map((filter, i) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`text-[clamp(2.1rem,7.5vw,7rem)] font-light leading-none tracking-[-0.03em] transition-colors duration-300 ${i === active ? 'italic' : 'text-paper/50 hover:text-paper'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid gap-y-14 md:grid-cols-12 md:gap-y-28 md:px-edge">
          {stories.filter(filters[active].test).map((story, i) => (
            <StoryCard key={story.slug} story={story} {...slots[i % slots.length]} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
