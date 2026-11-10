import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShieldCheck, ClipboardCheck, BookOpen, ArrowRight } from 'lucide-react'

const principles = [
  { icon: BookOpen, title: 'Selected', text: 'We carry a small range of phones we would recommend ourselves.' },
  { icon: ClipboardCheck, title: 'Tested', text: 'Each device is checked before it leaves us.' },
  { icon: ShieldCheck, title: 'Explained', text: 'Clear specs, clear ROM details, and honest notes on what to expect.' },
]

const romPoints = [
  {
    title: 'What it is',
    text: 'China ROM is software made for the Chinese market. It is the version these phones ship with in China.',
  },
  {
    title: 'What usually works',
    text: 'Core features, the camera, performance, and battery behave as expected. English is available on listed models.',
  },
  {
    title: 'What may need setup',
    text: 'Google Play and some Google services may not be preinstalled and can need manual setup.',
  },
  {
    title: 'What can differ',
    text: 'Network bands, notifications, Android Auto and banking apps can behave differently from global versions.',
  },
  {
    title: 'Who it suits',
    text: 'Buyers who want strong hardware at a good price and are comfortable with a little setup.',
  },
  {
    title: 'Before you order',
    text: 'Check your carrier’s network bands and the apps you rely on. No global ROM conversion is included.',
  },
]

function About() {
  const { hash } = useLocation()

  // Scroll to a section like /about#china-rom, otherwise start at the top
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <>
      <div className='info-page'>
        <div className='page-heading'>
          <p className='label'>About Mobosen</p>
          <h2>Considered phones. Clearly explained.</h2>
          <p className='muted'>
            Mobosen is a small store for people who want more phone and less noise. We choose a few
            China ROM smartphones, check them, and tell you plainly what to expect.
          </p>
        </div>

        <div className='about-split'>
          <div>
            <h3 className='about-title'>Who we are</h3>
          </div>
          <p className='muted about-text'>
            We started Mobosen after seeing how hard it was to buy a phone through scattered messages and
            unclear listings. We wanted one clear place with real specs, honest details, and a simple way to
            order.
          </p>
        </div>

        <div className='about-points'>
          {principles.map(({ icon: Icon, title, text }) => (
            <div key={title} className='trust-item'>
              <Icon size={24} strokeWidth={1.5} />
              <div>
                <p className='trust-title'>{title}</p>
                <p className='small muted'>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className='rom-section' id='china-rom'>
        <div className='page-heading'>
          <p className='label'>Know your phone</p>
          <h2>China ROM, clearly explained.</h2>
          <p className='muted'>
            Our phones ship with China ROM. Here is what that means in everyday use, so there are no
            surprises.
          </p>
        </div>

        <div className='rom-grid'>
          {romPoints.map((p) => (
            <div key={p.title} className='rom-item'>
              <h4>{p.title}</h4>
              <p className='muted'>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className='info-page'>
        <div className='about-split'>
          <div>
            <h3 className='about-title'>Questions?</h3>
          </div>
          <div className='about-contact'>
            <p className='muted about-text'>
              Not sure a phone suits your carrier or apps? Send us a message before you order.
            </p>
            <p>hello@mobosen.example</p>
            <div>
              <Link to='/shop' className='btn btn-primary'>
                Shop phones <ArrowRight size={20} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About