import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Beer, CalendarDays, Clock3, Coffee,
  Copy, Globe2, MapPin, MessageCircle, Minus, Phone, Plus, Search, ShoppingBag,
  UtensilsCrossed, Wine, X, GlassWater,
} from 'lucide-react'
import {
  booking, directions, facebook, official, officialMenus, phone, products, sections, whatsapp,
  type Product, type Section,
} from './catalog'
import { days, dictionary, groups, holidays, languages, tr, type Language } from './copy'
import {
  availableForPickup, changeQuantity, getLanguage, loadSelection, normalize, openWhatsappLink,
  pickupMessage, readRoute, storeSelection, type Filter, type Pick,
} from './model'

const icons = { cucina: UtensilsCrossed, birre: Beer, vini: Wine, distillati: GlassWater, te: Coffee }
const descriptors = { cucina: 'cucinaDesc', birre: 'birreDesc', vini: 'viniDesc', distillati: 'distillatiDesc', te: 'teDesc' } as const
const nav = [
  { page: 'menu', label: 'menu' }, { page: 'ritiro', label: 'pickup' },
  { page: 'eventi', label: 'events' }, { page: 'contatti', label: 'visit' },
] as const
const pickupSections: Section[] = ['birre', 'vini', 'te']
const weeklyHours = ['18:30–01:00', null, null, '18:30–01:00', '18:30–02:00', '18:30–02:00', '11:30–01:00']
const embeddedImages = (window as Window & { tavernaPreviewImages?: Record<string, string> }).tavernaPreviewImages
const photo = (name: string) => embeddedImages?.[name] ?? `/media/${name}.webp`
type T = ReturnType<typeof dictionary>

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Brand() {
  return <a className="brand" href="#" aria-label="Taverna dal Conte">
    <img src={photo('marchio')} width="51" height="51" alt="" />
    <span>Taverna <i>dal</i> Conte<small>Monzambano</small></span>
  </a>
}

function Home({ t }: { t: T }) {
  return <>
    <section className="hero">
      <img className="hero-photo" src={photo('bancone')} alt="" fetchPriority="high" />
      <div className="wrap hero-inner">
        <p className="eyebrow"><MapPin size={15} /> Monzambano · Valle del Mincio</p>
        <h1>{t('heroFirst')}<br /><em>{t('heroSecond')}</em></h1>
        <p className="hero-desc">{t('heroDescription')}</p>
        <div className="actions">
          <a className="button button-gold" href="#menu"><UtensilsCrossed size={18} /> {t('discover')} <ArrowRight size={17} /></a>
          <External className="button button-outline" href={booking}>{t('book')} <ArrowUpRight size={17} /></External>
        </div>
      </div>
    </section>
    <div className="quick">
      <div className="wrap quick-inner">
        <a href="#contatti"><MapPin size={18} /> <span>Via Belvedere 1, Monzambano</span></a>
        <a href="#contatti"><Clock3 size={18} /> <span>{t('hours')}</span></a>
        <a href="tel:+390376800660"><Phone size={17} /> <span>0376 800 660</span></a>
      </div>
    </div>
    <section className="wrap home-menus" aria-labelledby="menus-title">
      <div className="section-rule"><span /><Wine size={23} /><span /></div>
      <h2 id="menus-title">{t('menuHeading')}</h2>
      <p className="section-intro">{t('homeMenuIntro')}</p>
      <div className="category-grid">
        {sections.map(section => {
          const Icon = icons[section]
          return <a className={`category-card card-${section}`} key={section} href={`#menu/${section}`}>
            <span className="category-image"><img src={photo(section)} alt="" loading="lazy" /></span>
            <span className="category-body">
              <span className="category-icon"><Icon size={20} /></span>
              <strong>{t(section)}</strong>
              <span className="category-desc">{t(descriptors[section])}</span>
              <span className="category-open">{t('openMenu')} <ArrowRight size={15} /></span>
            </span>
          </a>
        })}
      </div>
    </section>
    <section className="wrap cellar-promo">
      <img src={photo('cantina')} alt={t('cellarPhoto')} loading="lazy" />
      <div>
        <ShoppingBag className="accent-icon" size={24} />
        <h2>{t('cellarHeading')}</h2>
        <p>{t('cellarDescription')}</p>
        <a className="button button-primary" href="#ritiro">{t('cellarButton')} <ArrowRight size={17} /></a>
      </div>
    </section>
    <section className="wrap home-visit">
      <h2>{t('bookingHeading')}</h2>
      <p>{t('locationDesc')}</p>
      <div className="actions">
        <External className="button button-primary" href={booking}><CalendarDays size={18} /> {t('book')} <ArrowUpRight size={17} /></External>
        <a className="button button-light" href="#contatti"><MapPin size={18} /> {t('visit')}</a>
      </div>
    </section>
  </>
}

function PageHeader({ title, description, photoName }: { title: string; description: string; photoName: string }) {
  return <section className="page-hero">
    <img src={photo(photoName)} alt="" />
    <div className="wrap"><h1>{title}</h1><p>{description}</p></div>
  </section>
}

function findProducts(filter: Filter, query: string, lang: Language, pickup = false) {
  const tokens = normalize(query).split(' ').filter(Boolean)
  const t = dictionary(lang)
  return products.filter(product => {
    if (pickup && !product.pickup) return false
    if (filter !== 'all' && product.section !== filter) return false
    const text = normalize([product.name, product.detail, t(product.section), tr(groups[product.group], lang)].join(' '))
    return tokens.every(token => text.includes(token))
  })
}

function FilterBar({ t, filter, options, onFilter, query, onQuery, pickup }: {
  t: T; filter: Filter; options: Section[]; onFilter: (filter: Filter) => void; query: string
  onQuery: (query: string) => void; pickup?: boolean
}) {
  return <div className="filter-bar">
    <label htmlFor="catalog-search">{t(pickup ? 'searchPickup' : 'search')}</label>
    <div className="searchbox">
      <Search size={20} aria-hidden="true" />
      <input id="catalog-search" value={query} onChange={event => onQuery(event.target.value)} maxLength={100}
        placeholder={t(pickup ? 'searchPlaceholderPickup' : 'searchPlaceholder')} />
      {query && <button className="icon-button" aria-label={t('clearSearch')} onClick={() => onQuery('')}><X size={21} /></button>}
    </div>
    <div className="filters" aria-label={t('menu')}>
      <button aria-pressed={filter === 'all'} onClick={() => onFilter('all')}>{t('all')}</button>
      {options.map(section => {
        const Icon = icons[section]
        return <button key={section} aria-pressed={filter === section} onClick={() => onFilter(section)}><Icon size={16} /> {t(section)}</button>
      })}
    </div>
  </div>
}

function ProductGroups({ items, lang, renderRow }: {
  items: Product[]; lang: Language; renderRow: (product: Product) => ReactNode
}) {
  const partitions = new Map<string, Product[]>()
  for (const product of items) {
    const list = partitions.get(product.group) ?? []
    list.push(product)
    partitions.set(product.group, list)
  }
  return <div className="product-groups">
    {[...partitions.entries()].map(([group, list]) => <section className="product-group" key={group}>
      <h2>{tr(groups[group], lang)}</h2>
      <ul>{list.map(product => <li className="product" key={product.id}>
        <div className="product-title"><span>{product.name}</span>{product.detail && <small>{product.detail}</small>}</div>
        {renderRow(product)}
      </li>)}</ul>
    </section>)}
  </div>
}

function Menu({ lang, initialFilter, t }: { lang: Language; initialFilter: Filter; t: T }) {
  const [query, setQuery] = useState('')
  const entries = findProducts(initialFilter, query, lang)
  const selectedSections = initialFilter === 'all' ? sections : [initialFilter]
  const formatPrice = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' })
  const selectFilter = (filter: Filter) => {
    const hash = filter === 'all' ? '#menu' : `#menu/${filter}`
    if (location.hash === hash) return
    history.pushState(null, '', hash)
    window.dispatchEvent(new Event('hashchange'))
  }
  return <>
    <PageHeader title={t('menuHeading')} description={t('menuIntro')} photoName="sala" />
    <div className="wrap page-content">
      <FilterBar t={t} filter={initialFilter} options={[...sections]} onFilter={selectFilter} query={query} onQuery={setQuery} />
      <p className="result-count" role="status">{entries.length} {t(entries.length === 1 ? 'result' : 'results')}</p>
      {entries.length
        ? <ProductGroups items={entries} lang={lang} renderRow={product => <span className="price">{product.price === null ? t('askPrice') : formatPrice.format(product.price)}</span>} />
        : <div className="empty"><p>{t('noResults')}</p><button className="button button-light" onClick={() => { setQuery(''); selectFilter('all') }}>{t('reset')}</button></div>}
      <aside className="source-list">
        <h2>{t('fullMenu')}</h2><p>{t('allItemsNote')}</p>
        <div className="link-row">
          {selectedSections.map(section => <External key={section} href={officialMenus[section]}>{t(section)} <ArrowUpRight size={15} /></External>)}
          {initialFilter === 'birre' && <External href={officialMenus.cucina}>{tr(groups.draft, lang)} <ArrowUpRight size={15} /></External>}
        </div>
      </aside>
    </div>
  </>
}

function PickupControls({ product, t, onChange }: { product: Product; t: T; onChange: (size: Pick['size'], amount: 1) => void }) {
  const [size, setSize] = useState<50 | 100>(50)
  return <div className="pickup-controls">
    {product.pickup === 'te' && <select aria-label={`${t('format')} · ${product.name}`} value={size}
      onChange={event => setSize(event.target.value === '100' ? 100 : 50)}>
      <option value="50">50 g</option><option value="100">100 g</option>
    </select>}
    <button className="add-button" onClick={() => onChange(product.pickup === 'te' ? size : null, 1)}
      aria-label={`${t('add')} · ${product.name}`}><Plus size={19} /><span>{t('add')}</span></button>
  </div>
}

function Pickup({ t, lang, selection, onChange }: {
  t: T; lang: Language; selection: Pick[]
  onChange: (product: Product, size: Pick['size'], amount: 1 | -1) => void
}) {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [note, setNote] = useState('')
  const [feedback, setFeedback] = useState('')
  const receipt = useRef<HTMLElement>(null)
  const entries = findProducts(filter, query, lang, true)
  const count = selection.reduce((sum, item) => sum + item.quantity, 0)
  const message = pickupMessage(selection, note)
  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message)
      setFeedback(t('copied'))
    } catch {
      setFeedback(t('copyFail'))
    }
  }

  return <>
    <PageHeader title={t('cellarHeading')} description={t('cellarDescription')} photoName="cantina" />
    <div className="wrap page-content pickup-layout">
      <div>
        <FilterBar pickup t={t} filter={filter} options={pickupSections} onFilter={setFilter} query={query} onQuery={setQuery} />
        <p className="result-count" role="status">{entries.length} {t(entries.length === 1 ? 'result' : 'results')}</p>
        {entries.length
          ? <ProductGroups items={entries} lang={lang} renderRow={product => <PickupControls product={product} t={t} onChange={(size, amount) => { onChange(product, size, amount); setFeedback('') }} />} />
          : <div className="empty"><p>{t('noResults')}</p><button className="button button-light" onClick={() => { setQuery(''); setFilter('all') }}>{t('reset')}</button></div>}
        <aside className="source-list">
          <h2>{t('fullMenu')}</h2><p>{t('moreChoices')}</p>
          <div className="link-row">
            {pickupSections.map(section => <External key={section} href={officialMenus[section]}>{t(section)} <ArrowUpRight size={15} /></External>)}
            <External href={whatsapp}>{t('whatsappContact')} <ArrowUpRight size={15} /></External>
          </div>
        </aside>
      </div>
      <aside className="receipt" id="selezione" ref={receipt} tabIndex={-1} aria-labelledby="selection-title">
        <div className="receipt-heading"><ShoppingBag size={23} /><h2 id="selection-title">{t('selection')}</h2><span aria-live="polite">{count}</span></div>
        {!count ? <p>{t('emptySelection')}</p> : <>
          <ul className="pick-list">
            {selection.map(row => {
              const product = availableForPickup.get(row.id)
              if (!product) return null
              const format = row.size ? ` · ${row.size} g` : ''
              return <li key={`${row.id}-${row.size}`}>
                <span>{product.name}{format}</span>
                <div className="stepper">
                  <button className="icon-button" onClick={() => { onChange(product, row.size, -1); setFeedback('') }} aria-label={`${t('remove')} · ${product.name}${format}`}><Minus size={16} /></button>
                  <span aria-label={t('quantity')}>{row.quantity}</span>
                  <button className="icon-button" onClick={() => { onChange(product, row.size, 1); setFeedback('') }} disabled={row.quantity >= 24} aria-label={`${t('add')} · ${product.name}${format}`}><Plus size={16} /></button>
                </div>
              </li>
            })}
          </ul>
          <label htmlFor="pickup-note">{t('freeText')}</label>
          <textarea id="pickup-note" rows={2} maxLength={240} value={note} onChange={event => { setNote(event.target.value); setFeedback('') }} />
          <details className="message-preview"><summary>{t('message')}</summary><p>{message}</p></details>
          <External className="button button-primary" href={openWhatsappLink(message)}><MessageCircle size={19} /> {t('openWhatsapp')} <ArrowUpRight size={16} /></External>
          <button className="button button-light" onClick={copyMessage}><Copy size={17} /> {t('copy')}</button>
          <p className="feedback" aria-live="polite">{feedback}</p>
          <small>{t('sentHint')}</small>
        </>}
        <small>{t('pickupNote')}</small>
      </aside>
      {count > 0 && <button className="button button-primary receipt-jump" onClick={() => { receipt.current?.focus({ preventScroll: true }); receipt.current?.scrollIntoView({ block: 'start' }) }}>
        <ShoppingBag size={18} /> {t('viewSelection')} ({count}) <ArrowDown size={17} />
      </button>}
    </div>
  </>
}

function reportDate() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

function Events({ t, lang }: { t: T; lang: Language }) {
  const today = reportDate()
  const date = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', timeZone: 'UTC' })
  const upcoming = holidays.filter(item => item.date >= today)
  return <>
    <PageHeader title={t('newsHeading')} description={t('newsDesc')} photoName="sala" />
    <section className="wrap page-content events-content">
      {upcoming.length > 0 && <>
        <h2>{t('holidayHours')} · 2026</h2>
        <ul className="event-list">
          {upcoming.map(event => <li key={event.date}>
            <time dateTime={event.date}>{date.format(new Date(event.date))}</time>
            <strong>{tr(event.label, lang)}</strong><span>{event.time}</span>
          </li>)}
        </ul>
        <p>{t('seasonalHours')}</p>
        <External className="text-link" href={official}>{t('datesSource')} <ArrowUpRight size={15} /></External>
      </>}
      <div className="event-actions">
        <External className="button button-primary" href={facebook}>{t('follow')} <ArrowUpRight size={17} /></External>
        <External className="button button-light" href={booking}><CalendarDays size={18} /> {t('book')}</External>
      </div>
    </section>
  </>
}

function Contacts({ t, lang }: { t: T; lang: Language }) {
  return <>
    <PageHeader title={t('findHeading')} description={t('locationDesc')} photoName="giardino" />
    <div className="wrap page-content contact-grid">
      <section className="contact-card">
        <MapPin className="accent-icon" size={24} />
        <h2>Taverna dal Conte</h2>
        <address>Via Belvedere 1<br />46040 Monzambano (MN)</address>
        <div className="contact-links">
          <External href={directions}><MapPin size={18} /> {t('directions')} <ArrowUpRight size={15} /></External>
          <a href={`tel:${phone}`} aria-label={t('call')}><Phone size={18} /> 0376 800 660</a>
          <External href={whatsapp}><MessageCircle size={18} /> {t('whatsappContact')} <ArrowUpRight size={15} /></External>
          <a href="mailto:tavernaconte@gmail.com">tavernaconte@gmail.com</a>
        </div>
        <External className="button button-primary" href={booking}><CalendarDays size={18} /> {t('book')} <ArrowUpRight size={17} /></External>
      </section>
      <section className="contact-card">
        <Clock3 className="accent-icon" size={24} />
        <h2>{t('ordinaryHours')}</h2>
        <dl className="hours-list">
          {days.map((day, i) => <div key={day[0]}><dt>{tr(day, lang)}</dt><dd>{weeklyHours[i] ?? t('closed')}</dd></div>)}
        </dl>
        <p>{t('verifyHours')}</p>
        <a className="text-link" href="#eventi">{t('events')} <ArrowRight size={17} /></a>
      </section>
      <figure className="contact-photo">
        <img src={photo('giardino')} alt="" loading="lazy" />
        <figcaption><External className="button button-light" href={`${official}/foto/`}>{t('viewGallery')} <ArrowUpRight size={17} /></External></figcaption>
      </figure>
    </div>
  </>
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [lang, setLang] = useState(getLanguage)
  const [selection, setSelection] = useState(loadSelection)
  const main = useRef<HTMLElement>(null)
  const previous = useRef(route.page)
  const t = dictionary(lang)
  useEffect(() => {
    function update() { setRoute(readRoute()) }
    window.addEventListener('hashchange', update)
    window.addEventListener('popstate', update)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('popstate', update)
    }
  }, [])
  useEffect(() => {
    if (previous.current === route.page) return
    previous.current = route.page
    window.scrollTo({ top: 0, behavior: 'instant' })
    main.current?.focus({ preventScroll: true })
  }, [route.page])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    storeSelection(selection)
  }, [selection])
  function onLanguage(language: Language) {
    const url = new URL(location.href)
    url.searchParams.set('lang', language)
    if (location.protocol !== 'file:') history.replaceState(null, '', url)
    setLang(language)
  }
  const count = selection.reduce((sum, entry) => sum + entry.quantity, 0)
  return <>
    <a className="skip" href="#contenuto" onClick={event => { event.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }}>{t('skip')}</a>
    <header className="header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav" aria-label={t('menu')}>
          {nav.map(item => <a key={item.page} href={`#${item.page}`} aria-current={route.page === item.page ? 'page' : undefined}>
            {t(item.label)}{item.page === 'ritiro' && count > 0 && <span className="nav-count">{count}</span>}
          </a>)}
        </nav>
        <div className="header-actions">
          <label className="language"><Globe2 size={17} aria-hidden="true" /><select aria-label={lang === 'it' ? 'Lingua' : lang === 'de' ? 'Sprache' : 'Language'} value={lang} onChange={event => {
            const next = languages.find(language => language === event.target.value)
            if (next) onLanguage(next)
          }}>
            <option value="it">IT</option><option value="en">EN</option><option value="de">DE</option>
          </select></label>
          <External className="button button-primary header-book" href={booking}><CalendarDays size={17} /><span>{t('book')}</span></External>
        </div>
      </div>
    </header>
    <main id="contenuto" tabIndex={-1} ref={main}>
      {route.page === 'home' && <Home t={t} />}
      {route.page === 'menu' && <Menu t={t} lang={lang} initialFilter={route.filter} />}
      {route.page === 'ritiro' && <Pickup t={t} lang={lang} selection={selection} onChange={(product, size, amount) => setSelection(previous => changeQuantity(previous, product, size, amount))} />}
      {route.page === 'eventi' && <Events t={t} lang={lang} />}
      {route.page === 'contatti' && <Contacts t={t} lang={lang} />}
    </main>
    <footer className="footer">
      <div className="wrap footer-inner">
        <Brand />
        <div><p>{t('proposal')}</p><External href={official}>{t('official')} <ArrowUpRight size={14} /></External></div>
      </div>
    </footer>
  </>
}
