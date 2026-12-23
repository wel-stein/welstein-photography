import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Photo from '../components/Photo'
import StoryCard from '../components/StoryCard'
import { packages } from '../data/packages'
import { getPhoto, stories } from '../data/stories'

const story = (slug) => stories.find((s) => s.slug === slug)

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

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
          <Photo
            folder="charles-fiona-wedding"
            number={10}
            alt="Bride and groom in silhouette by a window"
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/50" />
          <h1 className="absolute inset-x-0 bottom-0 px-edge pb-10 text-giant">
            Love, in <br />
            <i>light &amp; shadow</i>
          </h1>
        </section>

        {/* Scattered stories: edge to edge on phones, overlapping columns on desktop */}
        <section className="grid gap-y-14 pt-3 md:grid-cols-12 md:gap-y-0 md:px-edge md:pt-32">
          <StoryCard
            story={story('song-fong-hui-hoon-wedding')}
            frame="aspect-[4/5] md:aspect-[3/2]"
            sizes="(min-width: 768px) 60vw, 100vw"
            className="md:col-span-7 md:-ml-edge"
            captionClass="px-edge"
          />
          <StoryCard
            story={story('vince-carmen-wedding')}
            frame="aspect-[3/4]"
            sizes="(min-width: 768px) 32vw, 82vw"
            className="ml-[18vw] md:col-span-4 md:col-start-9 md:ml-0 md:mt-48"
            captionClass=""
          />
          <StoryCard
            story={story('boon-chien-xie-pre-wedding')}
            frame="aspect-[4/5]"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="md:col-span-5 md:col-start-2 md:-mt-24"
          />
          <StoryCard
            story={story('zack-yih-wedding')}
            frame="aspect-square"
            sizes="(min-width: 768px) 48vw, 100vw"
            className="md:col-span-6 md:col-start-7 md:-mr-edge md:ml-8 md:mt-32"
          />
        </section>
        <p className="mt-12 px-edge md:mt-20 md:text-right">
          <Link to="/gallery" className="link text-name">
            All {stories.length} stories
          </Link>
        </p>

        <section className="pt-28 md:pt-48">
          <h2 className="px-edge text-title">
            We don’t direct your day. <br />
            <i>We witness it.</i>
          </h2>
          <div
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
        </section>

        <Link to="/services" className="group mt-28 block px-edge pb-24 md:mt-48 md:pb-40">
          {packages.map((p) => (
            <span
              key={p.name}
              className="flex flex-wrap items-baseline justify-between gap-x-8 py-2 text-[clamp(2.4rem,7.5vw,7rem)] font-light leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-joy-bright"
            >
              <i>{p.name}</i> {p.price}
            </span>
          ))}
        </Link>
      </main>
      <Footer />
    </>
  )
}
