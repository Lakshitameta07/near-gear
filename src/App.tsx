import { useMemo, useState } from 'react'
import './App.css'

type Shop = {
  id: number
  name: string
  neighborhood: string
  distance: number
  rating: number
  reviews: number
  price: string
  hours: string
  open: boolean
  services: string[]
  image: string
  imageAlt: string
  initials: string
  color: string
}

const categories = ['All shops', 'Oil change', 'Brake repair', 'Diagnostics', 'Tires']

const shops: Shop[] = [
  {
    id: 1,
    name: 'GoodYear Auto Care',
    neighborhood: 'Mission District',
    distance: 0.4,
    rating: 4.9,
    reviews: 248,
    price: '$$',
    hours: 'Open until 6:00 PM',
    open: true,
    services: ['Oil change', 'Brake repair', 'Diagnostics', 'Tires'],
    image:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Mechanic checking the engine of a car in a repair shop',
    initials: 'GY',
    color: 'mint',
  },
  {
    id: 2,
    name: 'Mission Auto Works',
    neighborhood: 'Bernal Heights',
    distance: 0.8,
    rating: 4.8,
    reviews: 186,
    price: '$$',
    hours: 'Open until 7:00 PM',
    open: true,
    services: ['Oil change', 'Brake repair', 'Diagnostics'],
    image:
      'https://images.unsplash.com/photo-1632823471565-1ecdf5c5b3e3?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Clean neighborhood auto repair workshop',
    initials: 'MW',
    color: 'peach',
  },
  {
    id: 3,
    name: 'Sunset Garage',
    neighborhood: 'Castro',
    distance: 1.2,
    rating: 4.7,
    reviews: 132,
    price: '$',
    hours: 'Open until 5:30 PM',
    open: true,
    services: ['Oil change', 'Tires', 'Diagnostics'],
    image:
      'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Technician working on a vehicle at a local garage',
    initials: 'SG',
    color: 'blue',
  },
  {
    id: 4,
    name: 'Bay City Brake & Tire',
    neighborhood: 'Potrero Hill',
    distance: 1.6,
    rating: 4.9,
    reviews: 97,
    price: '$$$',
    hours: 'Opens tomorrow at 8:00 AM',
    open: false,
    services: ['Brake repair', 'Tires'],
    image:
      'https://images.unsplash.com/photo-1613214150384-7a8b7b92bd1c?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Car parked in front of an independent repair garage',
    initials: 'BC',
    color: 'lavender',
  },
]

function PinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  )
}

function WrenchIcon() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L15 12l-3-3 2.7-2.7Z" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.8Z" />
    </svg>
  )
}

function ShopCard({
  shop,
  active,
  onSelect,
}: {
  shop: Shop
  active: boolean
  onSelect: () => void
}) {
  return (
    <article
      className={`shop-card${active ? ' shop-card-active' : ''}`}
      onMouseEnter={onSelect}
      onFocus={onSelect}
    >
      <div className="shop-photo-wrap">
        <img className="shop-photo" src={shop.image} alt={shop.imageAlt} />
        <span className="shop-distance">
          <PinIcon size={13} />
          {shop.distance.toFixed(1)} mi
        </span>
        <span className={`shop-avatar ${shop.color}`}>{shop.initials}</span>
      </div>
      <div className="shop-details">
        <div className="shop-heading">
          <div>
            <h3>{shop.name}</h3>
            <p className="shop-area">{shop.neighborhood} · {shop.price}</p>
          </div>
          <div className="rating">
            <StarIcon />
            <strong>{shop.rating.toFixed(1)}</strong>
            <span>({shop.reviews})</span>
          </div>
        </div>
        <div className="service-tags">
          {shop.services.slice(0, 3).map((service) => (
            <span className="service-tag" key={service}>
              {service}
            </span>
          ))}
        </div>
        <div className="shop-footer">
          <span className={shop.open ? 'shop-hours' : 'shop-hours closed'}>
            <span className="status-dot" />
            {shop.hours}
          </span>
          <a
            className="directions-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${shop.neighborhood}, San Francisco`)}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Get directions to ${shop.name}`}
          >
            Directions <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('San Francisco, CA')
  const [activeCategory, setActiveCategory] = useState('All shops')
  const [openOnly, setOpenOnly] = useState(false)
  const [sortBy, setSortBy] = useState('recommended')
  const [activeShop, setActiveShop] = useState<number | null>(1)
  const [notice, setNotice] = useState('')

  const visibleShops = useMemo(() => {
    const query = search.trim().toLowerCase()
    const matchingShops = shops.filter((shop) => {
      const matchesSearch =
        !query ||
        shop.name.toLowerCase().includes(query) ||
        shop.neighborhood.toLowerCase().includes(query) ||
        shop.services.some((service) => service.toLowerCase().includes(query))
      const matchesCategory =
        activeCategory === 'All shops' || shop.services.includes(activeCategory)
      return matchesSearch && matchesCategory && (!openOnly || shop.open)
    })

    if (sortBy === 'rating') {
      return matchingShops.sort((first, second) => second.rating - first.rating)
    }

    if (sortBy === 'distance') {
      return matchingShops.sort((first, second) => first.distance - second.distance)
    }

    return matchingShops.sort((first, second) => first.id - second.id)
  }, [activeCategory, openOnly, search, sortBy])

  function useMyLocation() {
    if (!navigator.geolocation) {
      setNotice('Location sharing is not available in this browser.')
      return
    }

    setNotice('Checking your location…')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation(`${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`)
        setNotice('Showing local shops near your current location.')
      },
      () => {
        setNotice('Location access was not available. You can enter a location instead.')
      },
      { timeout: 8000 },
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="NearGear home">
          <span className="brand-mark"><WrenchIcon /></span>
          <span>near<span className="brand-accent">gear</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-active" href="#shops">Find a shop</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="for-shops-link" href="mailto:hello@neargear.example">
          For repair shops <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> THE LOCAL WAY TO GET IT FIXED</div>
            <h1>Good shops.<br />Right around <em>the corner.</em></h1>
            <p className="hero-description">
              Find a mechanic you can trust, just around the block. Compare
              local shops, real reviews, and the services you need.
            </p>
            <div className="hero-social-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>J</span><span>M</span><span>A</span><span>+</span>
              </div>
              <span><strong>2,400+</strong> neighbors found their mechanic</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=90"
              alt="A local mechanic taking care of a customer's car"
            />
            <div className="photo-caption">
              <span className="caption-icon"><WrenchIcon /></span>
              <span><strong>Good people. Honest work.</strong><small>That's how we pick our shops.</small></span>
            </div>
            <div className="hero-sticker">
              <span><StarIcon /></span>
              <strong>4.9</strong>
              <small>local average</small>
            </div>
          </div>
        </section>

        <section className="search-panel" aria-label="Find a repair shop">
          <label className="search-field service-search">
            <span className="field-icon"><SearchIcon /></span>
            <span className="field-content">
              <span className="field-label">What needs fixing?</span>
              <input
                aria-label="Search a service or shop"
                placeholder="Brakes, oil change, a shop..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </span>
          </label>
          <span className="search-divider" aria-hidden="true" />
          <label className="search-field location-search">
            <span className="field-icon"><PinIcon /></span>
            <span className="field-content">
              <span className="field-label">Where?</span>
              <input
                aria-label="Your location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </span>
            <button
              className="locate-button"
              type="button"
              onClick={useMyLocation}
              aria-label="Use my current location"
              title="Use my current location"
            >
              <PinIcon size={16} />
            </button>
          </label>
          <button className="search-button" type="button" onClick={() => setNotice('Your nearby shop results are up to date.')}>
            <SearchIcon />
            <span>Find a shop</span>
          </button>
          {notice && <p className="search-notice" role="status">{notice}</p>}
        </section>

        <section className="results-section" id="shops">
          <div className="results-topline">
            <div>
              <p className="section-kicker">YOUR NEIGHBORHOOD, YOUR MECHANIC</p>
              <h2>Repair shops near you</h2>
              <p className="results-subtitle">
                <PinIcon size={15} /> {location || 'Choose a location'} <span>·</span> {visibleShops.length} local {visibleShops.length === 1 ? 'shop' : 'shops'}
              </p>
            </div>
            <label className="sort-control">
              <span>Sort by</span>
              <select aria-label="Sort shops" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="distance">Nearest</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          <div className="filter-row">
            <div className="category-list" role="group" aria-label="Filter by service">
              {categories.map((category) => (
                <button
                  className={`category-chip${activeCategory === category ? ' selected' : ''}`}
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category === 'All shops' && <span className="all-icon">✳</span>}
                  {category}
                </button>
              ))}
            </div>
            <button
              className={`open-toggle${openOnly ? ' toggle-active' : ''}`}
              type="button"
              aria-pressed={openOnly}
              onClick={() => setOpenOnly((current) => !current)}
            >
              <span className="toggle-track"><span /></span>
              Open now
            </button>
          </div>

          <div className="discovery-grid">
            <div className="shop-list" aria-live="polite">
              {visibleShops.length > 0 ? (
                visibleShops.map((shop) => (
                  <ShopCard
                    key={shop.id}
                    shop={shop}
                    active={activeShop === shop.id}
                    onSelect={() => setActiveShop(shop.id)}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <span className="empty-icon"><WrenchIcon /></span>
                  <h3>No shops found just yet</h3>
                  <p>Try another service or turn off “Open now” to see more neighborhood options.</p>
                  <button
                    type="button"
                    className="reset-button"
                    onClick={() => {
                      setSearch('')
                      setActiveCategory('All shops')
                      setOpenOnly(false)
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
            <aside className="map-panel" aria-label="Map of nearby repair shops">
              <div className="map-label"><span className="map-live-dot" /> NEARBY SHOPS</div>
              <div className="map-road road-one" />
              <div className="map-road road-two" />
              <div className="map-road road-three" />
              <div className="map-road road-four" />
              <div className="map-road road-five" />
              <div className="map-green green-one" />
              <div className="map-green green-two" />
              <div className="map-water" />
              <span className="map-neighborhood n-one">MISSION</span>
              <span className="map-neighborhood n-two">CASTRO</span>
              <span className="map-neighborhood n-three">BERNAL HEIGHTS</span>
              {visibleShops.map((shop, index) => (
                <button
                  className={`map-pin pin-${index + 1}${activeShop === shop.id ? ' pin-active' : ''}`}
                  key={shop.id}
                  type="button"
                  aria-label={`Show ${shop.name}`}
                  onClick={() => setActiveShop(shop.id)}
                >
                  <WrenchIcon />
                </button>
              ))}
              <div className="map-you"><span /><small>YOU ARE HERE</small></div>
              <div className="map-zoom" aria-hidden="true"><span>+</span><span>−</span></div>
              <div className="map-credit">Map preview · San Francisco</div>
            </aside>
          </div>
        </section>

        <section className="trust-strip" id="how-it-works">
          <div className="trust-item">
            <span className="trust-icon trust-green"><StarIcon /></span>
            <span><strong>Reviews from real locals</strong><small>Know who's working on your car.</small></span>
          </div>
          <div className="trust-item">
            <span className="trust-icon trust-orange"><WrenchIcon /></span>
            <span><strong>Independent neighborhood shops</strong><small>Good work, close to home.</small></span>
          </div>
          <div className="trust-item">
            <span className="trust-icon trust-blue"><PinIcon /></span>
            <span><strong>Right where you need them</strong><small>Find trusted help around the corner.</small></span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="NearGear home">
          <span className="brand-mark"><WrenchIcon /></span>
          <span>near<span className="brand-accent">gear</span></span>
        </a>
        <p>Local care for the miles ahead.</p>
        <span>© 2026 NearGear</span>
      </footer>
    </div>
  )
}

export default App
