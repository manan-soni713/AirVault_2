import { useState } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Wind } from 'lucide-react'
import { formatPrice, type Product } from './data'
import { Button } from './components/Button'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Input } from './components/Input'
import { Modal } from './components/Modal'
import { Home } from './pages/Home'
import { WorkspaceViews } from './pages/WorkspaceViews'

type CartLine = { product: Product; quantity: number }
type User = { name: string; email: string }
type Dialog = 'auth' | 'cart' | null

const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')

function App() {
  const [view, setView] = useState('home')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [dialog, setDialog] = useState<Dialog>(null)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [user, setUser] = useState<User | null>(() => {
    const name = localStorage.getItem('airvault-user-name')
    const email = localStorage.getItem('airvault-user-email')
    return name && email ? { name, email } : null
  })

  const navigate = (nextView: string) => {
    setView(nextView)
    if (nextView === 'categories') {
      setView('home')
      window.setTimeout(() => document.getElementById('category-list')?.scrollIntoView({ behavior: 'smooth' }), 0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const addToCart = (product: Product) => {
    setCart((current) => {
      const line = current.find((item) => item.product.id === product.id)
      return line
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: string, change: number) => {
    setCart((current) => current
      .map((item) => item.product.id === productId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0))
  }

  const openSignIn = () => {
    setAuthMode('login')
    setDialog('auth')
  }

  const completeAuth = (nextUser: User, token: string) => {
    localStorage.setItem('airvault-user-name', nextUser.name)
    localStorage.setItem('airvault-user-email', nextUser.email)
    localStorage.setItem('airvault-token', token)
    setUser(nextUser)
    setDialog(null)
  }

  return (
    <div className="app-shell">
      <Header
        activeView={view}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onNavigate={navigate}
        onSearch={(value) => { setQuery(value); setCategory(''); setView('home') }}
        onAccount={() => user ? navigate('account') : openSignIn()}
        onCart={() => setDialog('cart')}
        signedIn={Boolean(user)}
      />
      {view === 'home'
        ? <Home query={query} category={category} onCategory={setCategory} onAdd={addToCart} onSignIn={openSignIn} onNavigate={navigate} />
        : <WorkspaceViews view={view} userName={user?.name.split(' ')[0] ?? ''} onSignIn={openSignIn} onNavigate={navigate} />}
      <Footer onNavigate={navigate} />

      {dialog === 'auth' && (
        <AuthDialog
          mode={authMode}
          onModeChange={setAuthMode}
          onClose={() => setDialog(null)}
          onSuccess={completeAuth}
        />
      )}
      {dialog === 'cart' && (
        <Modal title="Your cart" eyebrow={`${cart.reduce((sum, item) => sum + item.quantity, 0)} ITEMS`} onClose={() => setDialog(null)}>
          {cart.length ? <>
            <div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}>
              <span className={`cart-product-icon tone-${product.tone}`}><Wind size={19} /></span>
              <span className="cart-product-name"><strong>{product.name}</strong><small>{product.code}</small></span>
              <div className="quantity-control"><button aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(product.id, -1)}><Minus size={13} /></button><span>{quantity}</span><button aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(product.id, 1)}><Plus size={13} /></button></div>
              <strong className="cart-line-price">{formatPrice(product.price * quantity)}</strong>
              <button className="cart-remove" aria-label={`Remove ${product.name}`} onClick={() => setCart((current) => current.filter((item) => item.product.id !== product.id))}><Trash2 size={15} /></button>
            </div>)}</div>
            <div className="cart-total"><span>Subtotal <small>Excludes delivery & GST where applicable</small></span><strong>{formatPrice(cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0))}</strong></div>
            <Button className="cart-checkout" onClick={() => { setDialog(null); user ? navigate('account') : openSignIn() }}>Continue to checkout <ArrowRight size={16} /></Button>
          </> : <div className="cart-empty"><span className="empty-bag"><ShoppingBag size={25} /></span><h3>Your cart is ready when you are.</h3><p>Browse trade favourites and add the parts you need.</p><Button onClick={() => { setDialog(null); navigate('home') }}>Explore parts <ArrowRight size={15} /></Button></div>}
        </Modal>
      )}
    </div>
  )
}

type AuthDialogProps = {
  mode: 'login' | 'register'
  onModeChange: (mode: 'login' | 'register') => void
  onClose: () => void
  onSuccess: (user: User, token: string) => void
}

function AuthDialog({ mode, onModeChange, onClose, onSuccess }: AuthDialogProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())
    try {
      const response = await fetch(`${apiUrl}/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json() as { token?: string; user?: User; error?: string }
      if (!response.ok || !data.token || !data.user) throw new Error(data.error || 'We could not complete that request. Please try again.')
      onSuccess(data.user, data.token)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to reach the account service. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return <Modal title={mode === 'login' ? 'Welcome back.' : 'Join the trade counter.'} eyebrow="AIRVAULT TRADE ACCOUNT" onClose={onClose}>
    <p className="auth-intro">{mode === 'login' ? 'Sign in to see your trade pricing and manage your orders.' : 'Create an account to get started with AirVault trade supplies.'}</p>
    <form className="auth-form" onSubmit={submit}>
      {mode === 'register' && <Input id="auth-name" name="name" label="Full name" autoComplete="name" placeholder="Your name" required minLength={2} />}
      {mode === 'register' && <Input id="auth-company" name="companyName" label="Business name" autoComplete="organization" placeholder="Your trade business" required minLength={2} />}
      <Input id="auth-email" name="email" label="Email address" type="email" autoComplete="email" placeholder="you@business.com.au" required />
      <Input id="auth-password" name="password" label="Password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="At least 8 characters" required minLength={8} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <Button className="auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in to AirVault' : 'Create trade account'} <ArrowRight size={16} /></Button>
    </form>
    <p className="auth-switch">{mode === 'login' ? 'New to AirVault?' : 'Already have an account?'} <button type="button" onClick={() => { setError(''); onModeChange(mode === 'login' ? 'register' : 'login') }}>{mode === 'login' ? 'Create a trade account' : 'Sign in'}</button></p>
    <p className="auth-privacy">By continuing, you agree to our terms of service and privacy policy.</p>
  </Modal>
}

export default App
