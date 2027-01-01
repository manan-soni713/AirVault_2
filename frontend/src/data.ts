export type Product = {
  id: string
  name: string
  category: string
  code: string
  price: number
  unit: string
  icon: string
  tone: string
  badge?: string
}

export const categories = [
  { name: 'Air filtration', count: '248 products', icon: 'filter', tone: 'sage' },
  { name: 'Fan motors', count: '186 products', icon: 'fan', tone: 'blue' },
  { name: 'Compressors', count: '92 products', icon: 'compressor', tone: 'sand' },
  { name: 'Capacitors', count: '134 products', icon: 'capacitor', tone: 'lavender' },
  { name: 'Refrigeration', count: '310 products', icon: 'refrigeration', tone: 'mint' },
  { name: 'Controls & parts', count: '427 products', icon: 'controls', tone: 'rose' },
]

export const products: Product[] = [
  { id: 'filter-001', name: 'Pleated Panel Filter', category: 'Air filtration', code: 'AF-PF-2424', price: 18.5, unit: 'each', icon: 'filter', tone: 'sage', badge: 'Trade favourite' },
  { id: 'motor-014', name: 'Condenser Fan Motor', category: 'Fan motors', code: 'FM-1/4-825', price: 142, unit: 'each', icon: 'fan', tone: 'blue' },
  { id: 'cap-037', name: 'Dual Run Capacitor 45/5µF', category: 'Capacitors', code: 'RC-455-440', price: 24.9, unit: 'each', icon: 'capacitor', tone: 'lavender', badge: 'In stock' },
  { id: 'brass-021', name: 'Refrigeration Ball Valve', category: 'Refrigeration', code: 'RBV-14-OD', price: 38.75, unit: 'each', icon: 'refrigeration', tone: 'mint' },
  { id: 'comp-008', name: 'Rotary Compressor 2.5kW', category: 'Compressors', code: 'CMP-R25-240', price: 389, unit: 'each', icon: 'compressor', tone: 'sand' },
  { id: 'controls-012', name: 'Universal Defrost Timer', category: 'Controls & parts', code: 'CT-DEF-240', price: 56.4, unit: 'each', icon: 'controls', tone: 'rose' },
]

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(price)
