import { ArrowUpRight, Fan, Filter, Gauge, Plus, Snowflake, Zap } from 'lucide-react'
import type { Product } from '../data'
import { formatPrice } from '../data'
import { Button } from './Button'

const illustrations = { filter: Filter, fan: Fan, capacitor: Zap, refrigeration: Snowflake, compressor: Gauge, controls: Zap }

type Props = {
  product: Product
  onAdd: (product: Product) => void
}

export function ProductCard({ product, onAdd }: Props) {
  const Illustration = illustrations[product.icon as keyof typeof illustrations] ?? Gauge
  return (
    <article className="product-card">
      <div className={`product-art tone-${product.tone}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="product-art-mark"><Illustration size={53} strokeWidth={1.25} /></span>
        <span className="product-code">{product.code}</span>
        <button className="product-quickview" type="button" aria-label={`View ${product.name}`}><ArrowUpRight size={17} /></button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-price-row"><strong>{formatPrice(product.price)}</strong><span>/{product.unit}</span></div>
        <div className="product-card-bottom"><span className="stock-status"><i /> In stock</span><Button variant="secondary" className="add-button" aria-label={`Add ${product.name} to cart`} onClick={() => onAdd(product)}><Plus size={16} /><span>Add</span></Button></div>
      </div>
    </article>
  )
}
