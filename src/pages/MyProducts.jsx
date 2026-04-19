import React from 'react'
import { Link } from 'react-router-dom'
import { Star, ChevronRight, ShoppingBag, CheckCircle2, Clock3, XCircle } from 'lucide-react'

const productRecords = [
  {
    id: 'AT-984421',
    category: 'AUDIO & ELECTRONICS',
    title: 'Acoustic Pro-Elite Wireless',
    description: 'High-fidelity sound with adaptive noise cancellation and 40-hour battery life.',
    purchased: 'Oct 12, 2023',
    price: 299.0,
    quantity: 1,
    status: 'delivered',
    statusLabel: 'Delivered',
    badge: 'bg-secondary/10 text-secondary',
    rating: 4.5,
  },
  {
    id: 'AT-981105',
    category: 'WEARABLES',
    title: 'Series 8 Smart Chronograph',
    description: 'Next-generation health tracking with a stunning OLED edge-to-edge display.',
    purchased: 'Sep 28, 2023',
    price: 449.0,
    quantity: 1,
    status: 'delivered',
    statusLabel: 'Delivered',
    badge: 'bg-secondary/10 text-secondary',
    rating: 4.5,
  },
  {
    id: 'AT-989230',
    category: 'ACCESSORIES',
    title: 'Hand-Stitched Leather Sleeve',
    description: 'Premium full-grain Italian leather with soft microfiber interior lining.',
    purchased: 'Oct 18, 2023',
    price: 85.0,
    quantity: 1,
    status: 'processing',
    statusLabel: 'Processing',
    badge: 'bg-accent/10 text-accent',
    rating: 4.5,
    eta: 'Estimated arrival: Oct 22',
  }
]

const statusIcon = {
  delivered: CheckCircle2,
  processing: Clock3,
  cancelled: XCircle,
}

const MyProducts = () => {
  const filteredProducts = productRecords

  return (
    <main className="min-h-screen bg-background text-text-main selection:bg-primary/20 selection:text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6">
            <div className="space-y-3">
              <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">My Products</h1>
              <p className="max-w-3xl text-xl font-medium text-muted-foreground">Review and manage your purchased items</p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {filteredProducts.map((product) => {
              const Icon = statusIcon[product.status]
              return (
                <article key={product.id} className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
                  <div className="grid gap-6 p-6 sm:grid-cols-[220px_minmax(0,1fr)]">
                    <div className="flex items-center justify-center rounded-[2rem] bg-surface-soft p-6">
                      <div className="h-52 w-full rounded-[1.75rem] bg-muted" />
                    </div>

                    <div className="flex flex-col justify-between gap-8">
                      <div className="space-y-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">{product.category}</p>
                            <h2 className="mt-3 text-3xl font-black tracking-tight text-foreground">{product.title}</h2>
                          </div>
                          <div className="flex flex-col items-start gap-2 sm:items-end">
                            <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] ${product.badge}`}>
                              <Icon className="h-4 w-4" />
                              {product.statusLabel}
                            </span>
                            <div className="text-right">
                              <p className="text-3xl font-black text-foreground">${product.price.toFixed(2)}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.28em] text-text-muted">Qty: {product.quantity}</p>
                            </div>
                          </div>
                        </div>

                        <p className="text-base leading-7 text-muted-foreground">{product.description}</p>

                        <div className="flex flex-col gap-4 rounded-[1.75rem] bg-surface-soft p-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                          <div className="space-y-1">
                            <p className="font-semibold text-text-main">Order ID:</p>
                            <p>{product.id}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="font-semibold text-text-main">Purchased:</p>
                            <p>{product.purchased}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-6 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="inline-flex items-center gap-3 rounded-full bg-surface-soft px-4 py-3 text-sm text-muted-foreground">
                          <div className="inline-flex items-center gap-1">
                            {Array.from({ length: 5 }, (_, index) => (
                              <Star
                                key={index}
                                className={`h-4 w-4 ${index < Math.round(product.rating) ? 'text-primary' : 'text-muted-foreground'}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-semibold text-text-main">{product.rating.toFixed(1)}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 justify-start sm:justify-end">
                          <button className="inline-flex items-center justify-center rounded-[1.75rem] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
                            Write Review
                          </button>
                          <Link
                            to="/products"
                            className="inline-flex items-center justify-center rounded-[1.75rem] border border-border bg-background px-6 py-3 text-sm font-semibold text-text-main transition hover:bg-muted"
                          >
                            Buy Again
                          </Link>
                          <Link
                            to="/product/1"
                            className="inline-flex items-center gap-1 rounded-[1.75rem] px-5 py-3 text-sm font-semibold text-primary transition hover:text-primary/80"
                          >
                            View Details <ChevronRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}

export default MyProducts
