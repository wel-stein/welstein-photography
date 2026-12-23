import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Names from '../components/Names'
import Navbar from '../components/Navbar'
import Photo from '../components/Photo'
import Scrim from '../components/Scrim'
import { getPhotos, stories } from '../data/stories'
import usePageTitle from '../usePageTitle'

const rowLengths = [1, 2, 1, 3]

// Groups photos into desktop rows. Every photo keeps its own shape; an upright one never gets a row to itself.
function toRows(photos) {
  const rows = []
  let i = 0
  while (i < photos.length) {
    let length = rowLengths[rows.length % rowLengths.length]
    if (length === 1 && photos[i].height > photos[i].width) length = 2
    if (photos.length - i - length === 1 && photos.at(-1).height > photos.at(-1).width) length += 1
    rows.push(photos.slice(i, i + length))
    i += length
  }
  return rows
}

export default function WeddingStoryPage() {
  const { id } = useParams()
  const index = stories.findIndex((s) => s.slug === id)
  const story = stories[index]
  usePageTitle(story ? story.title : 'Story not found')

  if (!story) {
    return (
      <>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex min-h-[80svh] flex-col justify-end px-edge pb-16">
          <h1 tabIndex={-1} className="text-title">Story not found</h1>
          <p className="mt-6">
            <Link to="/gallery" className="link">Back to the gallery</Link>
          </p>
        </main>
        <Footer />
      </>
    )
  }

  const { folder, title, cover, focus, wide } = story
  const photos = getPhotos(folder)
    .map((photo, i) => ({ ...photo, number: i + 1 }))
  // The opening photo is not repeated below. With a wide cover, phones and desktops open on different photos.
  const rows = toRows(photos.filter((photo) => photo.number !== (wide || cover)))
  const next = stories[(index + 1) % stories.length]

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
          <Photo
            key={folder}
            folder={folder}
            number={cover}
            wide={wide}
            alt=""
            focus={focus}
            priority
            className="absolute inset-0 h-full w-full object-cover"
          />
          <Scrim />
          <h1 tabIndex={-1} className="absolute inset-x-0 bottom-0 max-w-[12ch] px-edge pb-12 text-giant md:pb-16">
            <Names>{title}</Names>
          </h1>
        </section>

        <div className="flex flex-col gap-2 pt-2 md:gap-4 md:pt-4">
          {wide && (
            <Photo folder={folder} number={wide} alt={`${title}, photo ${wide}`} className="h-auto w-full md:hidden" />
          )}
          {rows.map((row, r) => (
            <div
              key={row[0].number}
              className={`flex flex-col gap-2 md:flex-row md:gap-4 ${
                row.length > 1 ? 'md:px-4' : r % 4 === 0 ? 'md:pr-[16vw]' : 'md:pl-[16vw]'
              }`}
            >
              {row.map((photo) => (
                <div key={photo.number} className={`settle overflow-hidden md:basis-0 ${photo.number === cover ? 'hidden md:block' : ''}`} style={{ flexGrow: photo.width / photo.height }}>
                  <Photo
                    folder={folder}
                    number={photo.number}
                    alt={`${title}, photo ${photo.number}`}
                    sizes={row.length > 1 ? '(min-width: 768px) 60vw, 100vw' : '100vw'}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <Link to={`/gallery/${next.slug}`} className="group mt-24 block md:mt-40">
          <span className="block px-edge pb-6 text-title transition-colors duration-300 group-hover:text-joy-bright">
            Next, <Names>{next.title}</Names>
          </span>
          <span className="settle block aspect-[4/5] overflow-hidden md:aspect-video">
            <Photo folder={next.folder} number={next.cover} wide={next.wide} alt="" focus={next.focus} className="h-full w-full object-cover" />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  )
}
