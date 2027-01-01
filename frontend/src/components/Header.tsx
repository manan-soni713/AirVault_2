import { Search, ShoppingBag, UserRound, Wind } from 'lucide-react'
import { Button } from './Button'

type Props = {
  activeView: string
  cartCount: number
  onNavigate: (view: string) => void
  onSearch: (query: string) => void
  onAccount: () => void
  onCart: () => void
  signedIn: boolean
}

export function Header({ activeView, cartCount, onNavigate, onSearch, onAccount, onCart, signedIn }: Props) {
  return (
    <>
      <div className="announcement">
        <span><i className="announcement-dot" /> Trade supply, made simpler</span>
        <span>Guildford, NSW <b>·</b> Australia-wide delivery</span>
        <button type="button" onClick={() => onNavigate('help')}>Need a hand? <u>Talk to our team</u></button>
      </div>
      <header className="site-header">
        <button className="brand" type="button" onClick={() => onNavigate('home')} aria-label="AirVault home">
          <span className="brand-symbol"><Wind size={22} strokeWidth={2.2} /></span>
          <span className="brand-name">airvault<span>.</span><small>TRADE SUPPLIES</small></span>
        </button>
        <label className="header-search">
          <Search size={18} />
          <input aria-label="Search products" placeholder="Search parts, brands or product codes..." onChange={(event) => onSearch(event.target.value)} />
          <kbd>⌘ K</kbd>
        </label>
        <div className="header-actions">
          <button className="header-action account-action" type="button" onClick={onAccount}>
            <UserRound size={19} /><span>{signedIn ? 'My account' : 'Sign in'}<small>{signedIn ? 'Trade account' : 'Trade pricing'}</small></span>
          </button>
          <button className="header-action cart-action" type="button" onClick={onCart} aria-label={`Cart, ${cartCount} items`}>
            <span className="cart-icon"><ShoppingBag size={20} />{cartCount > 0 && <b>{cartCount}</b>}</span><span>Cart<small>{cartCount} items</small></span>
          </button>
          <Button className="mobile-signin" onClick={onAccount}>Sign in</Button>
        </div>
      </header>
      <nav className="main-nav" aria-label="Main navigation">
        <div className="nav-links">
          {[['home', 'Shop all'], ['categories', 'Categories'], ['brands', 'Brands'], ['orders', 'My orders'], ['help', 'Trade support']].map(([view, label]) => (
            <button type="button" key={view} className={activeView === view ? 'nav-link active' : 'nav-link'} onClick={() => onNavigate(view)}>{label}</button>
          ))}
        </div>
        <span className="nav-promise">Reliable parts. Ready when you are.</span>
      </nav>
    </>
  )
}
