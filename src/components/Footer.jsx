import { Link } from 'react-router-dom'
import { FACEBOOK_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/contact'

export default function Footer({ invite = true }) {
  return (
    <footer className={invite ? 'bg-joy' : ''}>
      {invite && (
        <Link to="/contact" className="group block px-edge pb-20 pt-16 md:pb-32 md:pt-28">
          <span className="block text-giant">
            When’s <br />
            <i className="inline-block transition-transform duration-500 motion-safe:group-hover:translate-x-4">the day?</i>
          </span>
          <span className="mt-8 inline-block underline decoration-1 underline-offset-[6px]">Check your date</span>
        </Link>
      )}
      <div className="flex flex-wrap gap-x-10 gap-y-3 px-edge py-8 text-[1.0625rem]">
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="py-1 hover:underline">
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="py-1 hover:underline">
          Facebook
        </a>
        <span className="py-1 md:ml-auto">© {new Date().getFullYear()} Welstein Photography</span>
      </div>
    </footer>
  )
}
