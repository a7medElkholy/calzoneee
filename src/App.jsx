import { useEffect, useRef, useState } from 'react'
import menu from './menu.js'
import logo from '../assets/logo.png'
import enDesc from './en.js'
import placeVideo from '../assets/place.mp4'

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp
} from 'react-icons/fa6'

const ICONS = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  TikTok: FaTiktok
}

const photos = import.meta.glob('../assets/*.jpg', {
  eager: true,
  import: 'default'
})

const photo = id => photos[`../assets/${id}.jpg`]

// بيانات المكان
const PHONE = '01000014278'
const WHATSAPP = '201000014278'
const ADDRESS = 'chillout sadat axis 1st settlement'
const HOURS = '10AM - 2AM'

const SOCIAL = {
  Facebook: 'https://www.facebook.com/share/1ABf4FJern/?mibextid=LQQJ4d',
  Instagram: 'https://www.instagram.com/calzoneee_eg?evlk=d3BibTdjODBjbDdj&utm_source=qr',
  TikTok: 'https://www.tiktok.com/@calzoneee_eg'
}

const blurbs = {
  chicken: 'فراخ متبلة بـ ١٢ طعم، من الشاورما للدايناميت.',
  beef: 'توشكا وبرجر وستيك جوه عجينة سخنة.',
  breakfast: 'ابدأ يومك بزعتر أو لبنة أو كيري بالعسل.',
  pizza: 'من المارجريتا للبوراتا والترافل.',
  burger: 'كلاسيك وتشيز وسموكي تشيكن.',
  pasta: 'بيستو وألفريدو وفرن وأكتر.',
  sides: 'بطاطس وبوتين وأصابع موتزاريلا.',
  salads: 'جرجير ويوناني وسيزر.',
  desserts: 'كالزوني نوتيلا وسان سباستيان.',
  drinks: 'قهوة وعصاير وموهيتو وسموزي.'
}

const blurbsEn = {
  chicken: '12 chicken flavours, from shawarma to dynamite.',
  beef: 'Toshka, burger and steak in hot dough.',
  breakfast: 'Start with zaatar, labneh or Kiri with honey.',
  pizza: 'From margherita to burrata and truffle.',
  burger: 'Classic, cheese and smoky chicken.',
  pasta: 'Pesto, alfredo, al forno and more.',
  sides: 'Fries, poutine and mozzarella sticks.',
  salads: 'Rocca, Greek and Caesar.',
  desserts: 'Nutella calzone and San Sebastian.',
  drinks: 'Coffee, juices, mojitos and smoothies.'
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'ar'
    } catch {
      return 'ar'
    }
  })

  const t = (ar, en) => lang === 'ar' ? ar : en

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t('rtl', 'ltr')

    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang])

  const [hash, setHash] = useState(location.hash.slice(1))
  const rail = useRef(null)

  // التحكم في سرعة الفيديو
  const videoRef = useRef(null)
  const VIDEO_SPEED =0.8

  useEffect(() => {
    const f = () => setHash(location.hash.slice(1))

    addEventListener('hashchange', f)

    return () => removeEventListener('hashchange', f)
  }, [])

  const cat = menu.find(c => c.id === hash)

  useEffect(() => {
    if (cat) {
      scrollTo(0, 0)
    } else if (hash) {
      document.getElementById(hash)?.scrollIntoView()
    }
  }, [hash])

  // تطبيق السرعة على الفيديوهين
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = VIDEO_SPEED
    }

  }, [cat])

  const slide = d => rail.current?.scrollBy({
    left: d * rail.current.clientWidth * 0.8,
    behavior: 'smooth'
  })

  return (
    <>
      <nav>
        <a href="#top" className="brand">
          <img src={logo} alt="Calzoneee" />
        </a>

        <div>
          <a href="#about">{t('مين إحنا', 'About')}</a>
          <a href="#menu">{t('المنيو', 'Menu')}</a>
          <a href="#social">{t('تابعنا', 'Follow')}</a>
          <a href="#contact">{t('كلّمنا', 'Contact')}</a>

          <a
            className="wa"
            href={'https://wa.me/' + WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp />
            {t('واتساب', 'WhatsApp')}
          </a>

          <button
            className="lang"
            onClick={() => setLang(t('en', 'ar'))}
          >
            {t('English', 'عربي')}
          </button>
        </div>
      </nav>

      {cat ? (
        <main className="wrap">
          <a className="btn" href="#menu">
            {t('رجوع للأقسام', 'Back to categories')}
          </a>

          <div className="chips">
            {menu.map(c => (
              <a
                key={c.id}
                href={'#' + c.id}
                aria-current={c === cat}
              >
                {t(c.ar, c.en)}
              </a>
            ))}
          </div>

          <h2>{t(cat.ar, cat.en)}</h2>

          <ul>
            {cat.items.map(([name, en, price, desc], i) => (
              <li key={i}>
                <div>
                  <b dir="auto">{t(name, en || name)}</b>

                  <strong dir="ltr">
                    {price}
                    {price.includes('M') ? '' : t(' ج', ' EGP')}
                  </strong>
                </div>

                <p dir="auto">
                  {lang === 'en'
                    ? (cat.id === 'drinks'
                      ? desc
                      : enDesc[cat.id]?.[i])
                    : desc}
                </p>
              </li>
            ))}
          </ul>
        </main>
      ) : (
        <main>

          {/* فيديو الهيدر */}
          <header id="top" className="place">

            {/* الفيديو الأصلي */}
            <video
              ref={videoRef}
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={e => { e.currentTarget.playbackRate = VIDEO_SPEED }}
            >
              <source
                src={placeVideo}
                type="video/mp4"
              />
            </video>

            <div className="hero-overlay" aria-hidden="true" />

            {/* الكلام والزرار فوق الفيديو */}
            <div className="hero-content">
              <h1 dir="ltr">Fold. Bite. Repeat.</h1>

              <a className="btn" href="#menu">
                {t('شوف المنيو', 'See the menu')}
              </a>
            </div>

          </header>

          <section id="about" className="wrap about">
            <h2>{t('مين إحنا', 'About us')}</h2>

            <p>
              {t(
                'في Calzoneee الحكاية بتبدأ بعجينة سخنة بنطبقها على حشوة تقيلة. كالزوني فراخ ولحمة، وجنبه بيتزا وباستا وبرجر وفطار وحلويات وقهوة. اطبق، اقطم، وكرّرها.',
                'At Calzoneee it starts with hot dough folded over a generous filling. Chicken and beef calzones, plus pizza, pasta, burgers, breakfast, desserts and coffee. Fold, bite, repeat.'
              )}
            </p>
          </section>

          <section id="menu" className="wrap">
            <div className="title">
              <h2>
                {t('هتاكل إيه النهارده؟', 'What are you craving?')}
              </h2>

              <span dir="ltr">
                <button
                  onClick={() => slide(-1)}
                  aria-label={t('التالي', 'Next')}
                >
                  ‹
                </button>

                <button
                  onClick={() => slide(1)}
                  aria-label={t('السابق', 'Previous')}
                >
                  ›
                </button>
              </span>
            </div>

            <div className="rail" ref={rail}>
              {menu.map(c => (
                <a
                  className="card"
                  key={c.id}
                  href={'#' + c.id}
                >
                  <div
                    className="pic"
                    style={
                      photo(c.id) && {
                        backgroundImage: `url(${photo(c.id)})`
                      }
                    }
                  >
                    <h3>{t(c.ar, c.en)}</h3>
                  </div>

                  <div className="info">
                    <p>
                      {t(blurbs[c.id], blurbsEn[c.id])}
                    </p>

                    <span className="btn">
                      {t('شوف الأسعار', 'See prices')}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

        </main>
      )}

      <section id="social" className="wrap social">
        <h2>{t('تابعنا', 'Follow us')}</h2>

        <div>
          {Object.entries(SOCIAL).map(([n, u]) => (
            <a
              className="icon"
              key={n}
              href={u || undefined}
              target="_blank"
              rel="noreferrer"
              aria-label={n}
            >
              {ICONS[n]({})}
            </a>
          ))}
        </div>
      </section>

      <footer id="contact">
        <img src={logo} alt="Calzoneee" />

        <h2>{t('كلّمنا', 'Contact us')}</h2>

        <p>
          {t('التليفون', 'Phone')}:{' '}
          {PHONE
            ? <a href={'tel:' + PHONE}>{PHONE}</a>
            : t('هيتضاف قريب', 'Coming soon')}
        </p>

        <p>
          {t('العنوان', 'Address')}:{' '}
          {ADDRESS || t('هيتضاف قريب', 'Coming soon')}
        </p>

        <p>
          {t('المواعيد', 'Hours')}:{' '}
          {HOURS || t('هتتضاف قريب', 'Coming soon')}
        </p>

        {WHATSAPP && (
          <a
            className="wa"
            href={'https://wa.me/' + WHATSAPP}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp />
            {t('اطلب على واتساب', 'Order on WhatsApp')}
          </a>
        )}
      </footer>
    </>
  )
}