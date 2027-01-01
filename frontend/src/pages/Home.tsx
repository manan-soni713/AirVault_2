import { ArrowDownRight, ArrowRight, Check, ChevronRight, Clock3, Headphones, PackageCheck, ShieldCheck, Truck, Wind } from 'lucide-react'
import { categories, products, type Product } from '../data'
import { Button } from '../components/Button'
import { ProductCard } from '../components/ProductCard'

const categoryIcons = [Wind, Wind, PackageCheck, ShieldCheck, Truck, Clock3]

type Props = {
  query: string
  category: string
  onCategory: (category: string) => void
  onAdd: (product: Product) => void
  onSignIn: () => void
  onNavigate: (view: string) => void
}

export function Home({ query, category, onCategory, onAdd, onSignIn, onNavigate }: Props) {
  const shownProducts = products.filter((product) => {
    const matchesQuery = `${product.name} ${product.category} ${product.code}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (!category || category === 'All products' || product.category === category)
  })

  return (
    <>
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-line" /> YOUR TRADE PARTNER, IN YOUR POCKET</div>
            <h1>Good work<br />needs <em>good parts.</em></h1>
            <p className="hero-description">The HVAC parts you rely on, from people who know the trade. Find it, order it, get back to work.</p>
            <div className="hero-actions"><Button onClick={() => document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' })}>Shop trade supplies <ArrowRight size={17} /></Button><button className="text-link" type="button" onClick={onSignIn}>Open a trade account <ArrowDownRight size={16} /></button></div>
            <div className="hero-proof"><span><Check size={14} /> Trade-only pricing</span><span><Check size={14} /> Australia-wide delivery</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-stamp"><span>BUILT FOR</span><strong>THE<br />TRADE</strong><i>✳</i></div>
            <div className="air-illustration">
              <div className="air-vane vane-a" /><div className="air-vane vane-b" /><div className="air-vane vane-c" />
              <div className="air-core"><Wind size={61} strokeWidth={1} /></div>
            </div>
            <div className="hero-float-card"><span className="float-icon"><PackageCheck size={17} /></span><span><strong>Parts, on their way.</strong><small>Reliable dispatch, every day.</small></span><i className="float-status" /></div>
            <span className="hero-serial">AAP · 2161 · EST. FOR THE TRADE</span>
          </div>
          <div className="hero-aside"><span>01 — 03</span><div /><span>SUPPLY<br />WITHOUT<br />THE RUNAROUND</span></div>
        </section>

        <section className="benefit-strip">
          <div className="benefit-inner">
            <div><span className="benefit-icon"><Truck size={19} /></span><span><strong>Australia-wide delivery</strong><small>Australia Post & StarTrack</small></span></div>
            <div><span className="benefit-icon"><ShieldCheck size={19} /></span><span><strong>Trade-first service</strong><small>We know your industry</small></span></div>
            <div><span className="benefit-icon"><Clock3 size={19} /></span><span><strong>Quick order turnaround</strong><small>Get back on the tools</small></span></div>
            <div><span className="benefit-icon"><Headphones size={19} /></span><span><strong>Local parts expertise</strong><small>Real people, ready to help</small></span></div>
          </div>
        </section>

        <section className="section page-width category-section" id="category-list">
          <div className="section-heading"><div><p className="eyebrow">FIND WHAT YOU NEED</p><h2>Shop by category</h2></div><button className="section-link" type="button" onClick={() => { onCategory('All products'); onNavigate('categories') }}>Explore all categories <ArrowRight size={16} /></button></div>
          <div className="category-grid">{categories.map((item, index) => {
            const Icon = categoryIcons[index]
            return <button className="category-card" type="button" key={item.name} onClick={() => { onCategory(item.name); onNavigate('home'); document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' }) }}>
              <span className={`category-icon tone-${item.tone}`}><Icon size={23} strokeWidth={1.6} /></span><span className="category-title">{item.name}</span><span className="category-count">{item.count}</span><ChevronRight className="category-arrow" size={16} />
            </button>
          })}</div>
        </section>

        <section className="section products-section" id="featured-products">
          <div className="page-width">
            <div className="section-heading product-heading"><div><p className="eyebrow">{query ? 'SEARCH RESULTS' : 'READY FOR THE NEXT JOB'}</p><h2>{query ? `Results for “${query}”` : 'Trade counter favourites'}</h2><p className="section-subtitle">{query ? `${shownProducts.length} matching products` : 'Dependable parts, picked by the people who know.'}</p>{!query && <p className="catalog-note">Sample catalogue preview · connect live trade pricing and stock before launch.</p>}</div><button className="section-link" type="button" onClick={() => { onCategory('All products'); onNavigate('categories') }}>Shop all parts <ArrowRight size={16} /></button></div>
            <div className="filter-row"><div className="filter-chips">{['All products', ...categories.map((item) => item.name)].map((label) => <button type="button" key={label} className={(category || 'All products') === label ? 'filter-chip selected' : 'filter-chip'} onClick={() => onCategory(label === 'All products' ? '' : label)}>{label}</button>)}</div><span className="results-count">Showing {shownProducts.length} items <i>·</i> prices in INR</span></div>
            {shownProducts.length ? <div className="product-grid">{shownProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="empty-search"><span>No parts found just yet.</span><p>Try a different product name or code.</p><Button variant="secondary" onClick={() => { onCategory(''); }}>Clear filters</Button></div>}
            <div className="trade-callout"><span className="callout-mark"><Wind size={23} /></span><span><strong>Got a trade account?</strong><small>Sign in for your pricing, quick reorders and order history.</small></span><Button variant="secondary" onClick={onSignIn}>Sign in to your account <ArrowRight size={15} /></Button></div>
          </div>
        </section>

        <section className="help-banner page-width"><div className="help-mark">?</div><div><p className="eyebrow">CAN'T FIND THE RIGHT PART?</p><h2>Let's track it down together.</h2><p>Our team knows the ins and outs of HVAC. Tell us what you need and we’ll help find a fit.</p></div><Button variant="secondary" onClick={() => onNavigate('help')}>Talk to our team <ArrowRight size={16} /></Button></section>
      </main>
    </>
  )
}
