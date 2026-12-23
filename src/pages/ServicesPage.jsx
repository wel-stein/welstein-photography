import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Photo from '../components/Photo'
import Scrim from '../components/Scrim'
import { packages } from '../data/packages'
import usePageTitle from '../usePageTitle'

const faqs = [
  { question: 'Which days do you shoot?', answer: 'Weekends and public holidays only.' },
  { question: 'Do you take outstation weddings?', answer: 'No, we don’t take outstation bookings. We’re based in Johor Bahru.' },
  { question: 'How early should we book?', answer: '6 months in advance.' },
  { question: 'When do we get our photos?', answer: 'A preview of 30–50 photos within 48 hours. The full set in 8–10 weeks.' },
  { question: 'Can we have the raw files?', answer: 'No, we only deliver finished, edited photos.' },
]

const covers = [
  { folder: 'ken-cherry', number: 6, alt: 'Bride and groom on a sweeping staircase', focus: '50% 40%' },
  { folder: 'orcas-christina-wedding', number: 5, alt: 'Groom lifting the bride’s red veil', focus: '35% 50%' },
]

export default function ServicesPage() {
  usePageTitle('Packages')

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <h1 tabIndex={-1} className="sr-only">Packages</h1>
        <div className="md:grid md:grid-cols-12">
          {packages.map((p, i) => {
            const gutter = i === 0 ? 'px-edge md:pr-6' : 'px-edge md:pl-10'
            return (
              <section key={p.name} className={i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:pt-64'}>
                <div className={`settle relative overflow-hidden ${i === 0 ? 'h-[78svh] md:h-[92svh]' : 'mt-16 h-[62svh] md:mt-0 md:h-[70svh]'}`}>
                  <Photo {...covers[i]} priority={i === 0} sizes="(min-width: 768px) 60vw, 100vw" className="h-full w-full object-cover" />
                  <Scrim menu={i === 0} low />
                </div>
                <div className={`relative -mt-[0.5em] ${gutter} text-giant md:text-[clamp(4rem,9.5vw,9rem)]`}>{p.price}</div>
                <h2 className={`mt-5 ${gutter} text-name italic`}>{p.name}</h2>
                <p className={`mt-2 ${gutter}`}>
                  {p.hours}, {p.photos}
                  {p.extra && <span className="block">{p.extra}</span>}
                </p>
              </section>
            )
          })}
        </div>
        <p className="px-edge pt-14 text-name md:pt-24">Every photo colour-adjusted, delivered in soft copy.</p>

        <section className="px-edge pb-24 pt-24 md:pb-40 md:pt-40">
          <h2 className="text-title italic">Good to know</h2>
          <dl className="mt-10 md:mt-16">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-t border-paper/20 py-6 md:grid md:grid-cols-2 md:gap-12 md:py-8">
                <dt className="text-muted">{faq.question}</dt>
                <dd className="mt-1 max-w-[24ch] text-name md:mt-0">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  )
}
