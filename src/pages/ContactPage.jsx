import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Photo from '../components/Photo'
import Scrim from '../components/Scrim'
import { WHATSAPP_NUMBER } from '../data/contact'
import { packages } from '../data/packages'
import usePageTitle from '../usePageTitle'

const textFields = [
  { name: 'name',    label: 'Your name', required: true, autoComplete: 'name' },
  { name: 'partner', label: 'Partner’s name' },
  { name: 'date',    label: 'Wedding date', hint: 'Weekends and public holidays only' },
  { name: 'venue',   label: 'Venue' },
  { name: 'email',   label: 'Email', type: 'email', autoComplete: 'email', wide: true },
]

const selectFields = [
  {
    name: 'package',
    label: 'Package',
    options: [...packages.map((p) => `${p.name} (${p.price})`), 'Not sure yet'],
  },
  {
    name: 'source',
    label: 'How you found us',
    options: ['Facebook', 'Friend or family', 'Wedding planner or vendor', 'Google search', 'Other'],
  },
]

// Order and labels of the lines in the WhatsApp message
const messageLines = [
  ['name', 'Name'],
  ['partner', 'Partner'],
  ['email', 'Email'],
  ['date', 'Wedding date'],
  ['venue', 'Venue'],
  ['package', 'Package'],
  ['source', 'Heard about us via'],
  ['message', 'About our day'],
]

function handleSubmit(e) {
  e.preventDefault()
  const data = new FormData(e.currentTarget)
  const details = messageLines
    .map(([key, label]) => {
      const value = (data.get(key) || '').trim()
      return value && `${label}: ${value}`
    })
    .filter(Boolean)
  const text = ["Hi Welstein Photography, I'd like to inquire about wedding photography.", '', ...details].join('\n')
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
}

export default function ContactPage() {
  usePageTitle('Contact')

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="md:grid md:grid-cols-12">
        <div className="relative h-[64svh] overflow-hidden md:sticky md:top-0 md:col-span-5 md:h-screen">
          <Photo
            folder="charles-fiona-wedding"
            number={9}
            alt="Bride and groom walking hand in hand"
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="h-full w-full object-cover"
          />
          <Scrim />
        </div>

        <section className="relative -mt-[2.2rem] px-edge pb-20 md:col-span-7 md:mt-0 md:pb-32 md:pl-20 md:pt-44">
          <h1 tabIndex={-1} className="text-giant md:-ml-40">
            Tell us <br />
            <i>everything</i>
          </h1>

          <form className="mt-14 grid max-w-3xl gap-x-12 gap-y-9 md:mt-20 lg:grid-cols-2" onSubmit={handleSubmit}>
            {textFields.map(({ label, wide, hint, ...input }) => (
              <div key={input.name} className={wide ? 'lg:col-span-2' : ''}>
                <label htmlFor={input.name} className="text-muted">
                  {label}
                </label>
                <input
                  id={input.name}
                  type="text"
                  className="field"
                  aria-describedby={hint && `${input.name}-hint`}
                  {...input}
                />
                {hint && (
                  <p id={`${input.name}-hint`} className="mt-2 text-[1.0625rem] leading-snug text-muted">
                    {hint}
                  </p>
                )}
              </div>
            ))}

            {selectFields.map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name} className="text-muted">{f.label}</label>
                <div className="relative">
                  <select id={f.name} name={f.name} defaultValue="" className="field appearance-none pr-8">
                    <option value="" className="bg-night">Select one</option>
                    {f.options.map((o) => (
                      <option key={o} className="bg-night">{o}</option>
                    ))}
                  </select>
                  <svg viewBox="0 0 12 8" aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 w-3 -translate-y-1/2 fill-none stroke-current">
                    <path d="m1 1 5 5 5-5" />
                  </svg>
                </div>
              </div>
            ))}

            <div className="lg:col-span-2">
              <label htmlFor="message" className="text-muted">Your day</label>
              <textarea id="message" name="message" rows={3} className="field resize-none" />
            </div>

            <button type="submit" className="press w-full whitespace-nowrap bg-joy px-10 py-5 text-[1.375rem] leading-none hover:bg-paper hover:text-night md:w-fit">
              Send on WhatsApp
            </button>
          </form>
        </section>
      </main>
      <Footer invite={false} />
    </>
  )
}
