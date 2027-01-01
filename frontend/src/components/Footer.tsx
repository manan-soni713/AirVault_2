import { ArrowUpRight, Wind } from 'lucide-react'

type Props = { onNavigate: (view: string) => void }

export function Footer({ onNavigate }: Props) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <button className="brand footer-logo" type="button" onClick={() => onNavigate('home')}>
            <span className="brand-symbol"><Wind size={21} /></span><span className="brand-name">airvault<span>.</span><small>TRADE SUPPLIES</small></span>
          </button>
          <p>Keeping Australian trade moving with the parts you need, and the people who know them.</p>
          <span className="footer-location">Guildford, NSW 2161 · Australia</span>
        </div>
        <div className="footer-column"><strong>Shop</strong><button onClick={() => onNavigate('categories')}>All categories</button><button onClick={() => onNavigate('brands')}>Popular brands</button><button onClick={() => onNavigate('home')}>New arrivals</button></div>
        <div className="footer-column"><strong>Trade account</strong><button onClick={() => onNavigate('account')}>Account benefits</button><button onClick={() => onNavigate('orders')}>Order tracking</button><button onClick={() => onNavigate('help')}>Delivery information</button></div>
        <div className="footer-contact"><strong>Real people, real support.</strong><p>Our team knows HVAC. Get help finding the right part.</p><button onClick={() => onNavigate('help')}>Contact the team <ArrowUpRight size={15} /></button><span>Mon–Fri, 7:30am–4:30pm AEST</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Advanced Air Parts Pty Ltd. All rights reserved.</span><span>Built for Australian trade <i>✳</i></span><button onClick={() => onNavigate('admin')}>Staff portal</button></div>
    </footer>
  )
}
