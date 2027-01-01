import { ArrowRight, Boxes, ClipboardList, Clock3, FileText, Headphones, PackageCheck, Plus, Search, Settings2, Truck, Users, Wind } from 'lucide-react'
import { Button } from '../components/Button'
import { formatPrice } from '../data'

type Props = { view: string; userName: string; onSignIn: () => void; onNavigate: (view: string) => void }

const recentOrders = [
  { id: '#AV-2481', customer: 'Westside Mechanical', date: 'Today, 10:42 am', status: 'Ready to ship', total: 684.5 },
  { id: '#AV-2480', customer: 'CoolFlow Services', date: 'Today, 9:18 am', status: 'Processing', total: 1240 },
  { id: '#AV-2479', customer: 'J. Hartley HVAC', date: 'Today, 8:56 am', status: 'Ready to ship', total: 238.75 },
  { id: '#AV-2478', customer: 'Northern Air Co.', date: 'Yesterday', status: 'Delivered', total: 892 },
]

export function WorkspaceViews({ view, userName, onSignIn, onNavigate }: Props) {
  if (view === 'admin') {
    return <main className="workspace-page"><div className="workspace-shell"><aside className="workspace-sidebar"><div className="side-brand"><span className="brand-symbol"><Wind size={20} /></span><span>AirVault <small>STAFF PORTAL</small></span></div><span className="side-label">WORKSPACE</span><button className="side-item selected"><Boxes size={17} /> Overview</button><button className="side-item"><PackageCheck size={17} /> Orders <b>12</b></button><button className="side-item"><ClipboardList size={17} /> Products</button><button className="side-item"><Users size={17} /> Customers</button><button className="side-item"><Settings2 size={17} /> Settings</button><div className="side-user"><span className="avatar">AP</span><span><strong>AirVault team</strong><small>Operations</small></span></div></aside>
      <section className="workspace-main">
        <div className="workspace-top">
          <div>
            <p className="eyebrow">DEMO DATA · OPERATIONS OVERVIEW</p>
            <h1>Good morning, team.</h1>
            <p>Preview of an AirVault staff workspace. Connect your operations data to go live.</p>
          </div>
          <Button><Plus size={16} /> Add product</Button>
        </div>
        <div className="admin-stats">
          <div><span>Orders today</span><strong>24</strong><small className="stat-up">↑ 12% <i>vs. last week</i></small></div>
          <div><span>Awaiting dispatch</span><strong>08</strong><small>Needs attention</small></div>
          <div><span>Active trade accounts</span><strong>1,284</strong><small className="stat-up">↑ 4.8% <i>this month</i></small></div>
          <div><span>Gross sales <i className="stat-period">This month</i></span><strong>{formatPrice(48290)}</strong><small className="stat-up">↑ 8.2% <i>vs. last month</i></small></div>
        </div>
        <div className="workspace-panels">
          <section className="workspace-panel">
            <div className="panel-title">
              <span><h2>Recent orders</h2><p>Sample orders for dashboard preview.</p></span>
              <button className="section-link">View all <ArrowRight size={15} /></button>
            </div>
            <table className="orders-table">
              <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>STATUS</th><th>TOTAL</th></tr></thead>
              <tbody>{recentOrders.map(({ id, customer, date, status, total }) => (
                <tr key={id}>
                  <td className="order-id">{id}</td>
                  <td>{customer}</td>
                  <td>{date}</td>
                  <td><span className={`order-status ${status.toLowerCase().replace(/ /g, '-')}`}>{status}</span></td>
                  <td className="order-total">{formatPrice(total)}</td>
                </tr>
              ))}</tbody>
            </table>
          </section>
          <section className="workspace-panel dispatch-panel">
            <div className="panel-title">
              <span><h2>Dispatch queue</h2><p>Today's pick and pack.</p></span>
              <button className="panel-icon"><Truck size={17} /></button>
            </div>
            <div className="dispatch-count"><strong>08</strong><span>orders to<br />dispatch</span></div>
            <div className="dispatch-progress"><span style={{ width: '63%' }} /></div>
            <p className="dispatch-caption">5 of 8 orders packed</p>
            <Button variant="secondary">Open dispatch queue <ArrowRight size={15} /></Button>
            <div className="dispatch-note"><Clock3 size={15} /><span>StarTrack pickup at <strong>3:30 pm</strong></span></div>
          </section>
        </div>
      </section></div></main>
  }
  if (view === 'orders' || view === 'account') {
    return <main className="page-width content-page"><p className="eyebrow">TRADE ACCOUNT</p><h1>{userName ? `Welcome back, ${userName}.` : 'Your trade account.'}</h1><p className="content-lede">A simpler way to manage parts, orders and your day on the tools.</p>{userName ? <div className="account-grid"><div className="account-feature"><span className="benefit-icon"><PackageCheck size={20} /></span><h2>Your orders</h2><p>Track deliveries and find invoices from your recent orders.</p><Button variant="secondary">View order history <ArrowRight size={16} /></Button></div><div className="account-feature"><span className="benefit-icon"><FileText size={20} /></span><h2>Account details</h2><p>Your trade pricing and account details are ready when you are.</p><Button variant="secondary">Manage account <ArrowRight size={16} /></Button></div><div className="account-feature"><span className="benefit-icon"><Headphones size={20} /></span><h2>Trade support</h2><p>Get help from our local parts team.</p><Button variant="secondary" onClick={() => onNavigate('help')}>Contact our team <ArrowRight size={16} /></Button></div></div> : <div className="account-signin"><div className="account-signin-mark"><Wind size={28} /></div><div><h2>Sign in for your trade account</h2><p>Access trade pricing, track your orders and reorder in a few clicks.</p></div><Button onClick={onSignIn}>Sign in or register <ArrowRight size={16} /></Button></div>}</main>
  }
  if (view === 'help') {
    return <main className="page-width content-page support-page"><p className="eyebrow">HERE WHEN YOU NEED US</p><h1>Trade support, from people who get it.</h1><p className="content-lede">Need help finding a part, checking an order or sorting delivery? Our Guildford team is ready to help.</p><div className="support-cards"><div className="account-feature"><span className="benefit-icon"><Headphones size={20} /></span><h2>Call the trade counter</h2><p>Speak with our team during business hours.</p><strong className="support-detail">(02) 9632 5555</strong><small>Monday–Friday, 7:30am–4:30pm AEST</small></div><div className="account-feature"><span className="benefit-icon"><Search size={20} /></span><h2>Looking for a part?</h2><p>Send us the part number, model or a photo and we’ll help track it down.</p><Button variant="secondary">Email our parts team <ArrowRight size={16} /></Button></div><div className="account-feature"><span className="benefit-icon"><Truck size={20} /></span><h2>Delivery & orders</h2><p>Australia Post and StarTrack delivery from our Guildford warehouse.</p><Button variant="secondary" onClick={() => onNavigate('orders')}>Check order options <ArrowRight size={16} /></Button></div></div><div className="support-address"><strong>Advanced Air Parts Pty Ltd</strong><span>Guildford, NSW 2161 · Australia</span></div></main>
  }
  return <main className="page-width content-page"><p className="eyebrow">EXPLORE AIRVAULT</p><h1>{view === 'brands' ? 'Brands built for the job.' : 'The trade counter, online.'}</h1><p className="content-lede">{view === 'brands' ? 'Browse trusted HVAC and refrigeration brands. Our range is growing—ask our team about a specific part or manufacturer.' : 'Browse parts by category, find what you need and get a hand from our local team.'}</p><div className="account-signin"><div className="account-signin-mark"><Wind size={28} /></div><div><h2>{view === 'brands' ? 'Looking for a specific brand?' : 'Start with the parts counter'}</h2><p>{view === 'brands' ? 'Talk to us about availability, alternatives and compatible parts.' : 'Search our trade favourites or explore our parts categories.'}</p></div><Button onClick={() => onNavigate('home')}>Browse products <ArrowRight size={16} /></Button></div><button className="back-home" onClick={() => onNavigate('help')}>Need help? Talk to our team <ArrowRight size={15} /></button></main>
}
