import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Package,
  Printer,
  Truck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate, formatPrice } from '../lib/utils'
import { useOrdersStore } from '../store/orders'
import { site } from '../data/site'
import { Button, ButtonLink } from '../components/ui/Button'
import { SmartImage } from '../components/ui/SmartImage'

export function OrderConfirmationPage() {
  const { id = '' } = useParams()
  const orders = useOrdersStore((state) => state.orders)
  const order = orders.find((entry) => entry.id === id)
  useDocumentTitle(order ? `Order ${order.id}` : 'Order not found')

  if (!order) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
          <Package size={24} strokeWidth={1.1} />
        </span>
        <h1 className="mt-6 font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-tight text-ink">
          We cannot find that order.
        </h1>
        <p className="mt-3 max-w-md text-[0.86rem] leading-6 text-muted">
          Orders are stored in this browser. If you have cleared your browsing data
          or opened this link elsewhere, the record may no longer be available.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <ButtonLink to="/collections">
            Continue shopping
            <ArrowRight size={14} strokeWidth={1.4} />
          </ButtonLink>
          <ButtonLink to="/account" variant="outline">
            View my account
          </ButtonLink>
        </div>
      </div>
    )
  }

  const paymentLabel =
    order.paymentMethod === 'cod' ? 'Cash on delivery' : 'Bank transfer'

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex flex-col items-center py-12 text-center sm:py-16">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <Check size={26} strokeWidth={1.2} />
          </span>
          <p className="eyebrow eyebrow-center mt-6">Order confirmed</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-ink">
            Thank you, {order.customerName.split(' ')[0]}.
          </h1>
          <p className="mt-4 max-w-lg text-[0.88rem] leading-7 text-muted">
            Your order has been recorded. A confirmation would normally follow by
            email to {order.email}. This demonstration storefront stores the order in
            your browser only.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.62rem] uppercase tracking-[0.14em] text-muted">
            <span>
              Order <span className="text-ink">{order.id}</span>
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>{formatDate(order.createdAt)}</span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Confirmed
            </span>
          </div>
        </div>
      </div>

      <div className="container-x mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <h2 className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink">
              Your selection
            </h2>
            <span className="text-[0.6rem] uppercase tracking-[0.1em] text-muted">
              {order.items.length} {order.items.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>

          <ul className="divide-y divide-line">
            {order.items.map((line) => (
              <li key={line.productId} className="flex gap-4 py-5 sm:gap-5">
                <Link
                  to={`/collections`}
                  className="block w-[76px] shrink-0 sm:w-[88px]"
                  aria-label={`${line.name} — browse the collection`}
                >
                  <span className="block aspect-[4/5] overflow-hidden bg-stone">
                    <SmartImage src={line.image} alt={line.name} sizes="88px" />
                  </span>
                </Link>
                <div className="flex min-w-0 flex-1 items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.5rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
                      {line.brand}
                    </p>
                    <p className="mt-1 font-serif text-[1.2rem] leading-tight text-ink">
                      {line.name}
                    </p>
                    <p className="mt-1 text-[0.62rem] text-muted">
                      Quantity {line.quantity} · {formatPrice(line.unitPrice)} each
                    </p>
                  </div>
                  <span className="price-tabular shrink-0 text-[0.78rem] text-ink">
                    {formatPrice(line.unitPrice * line.quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-2 border-t border-line pt-5">
            <dl className="ml-auto max-w-xs space-y-2.5 text-[0.76rem]">
              <div className="flex items-baseline justify-between gap-5">
                <dt className="text-muted">Subtotal</dt>
                <dd className="price-tabular text-ink">{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-5">
                <dt className="text-muted">Insured delivery</dt>
                <dd className="text-[0.66rem] uppercase tracking-[0.1em] text-success">
                  {order.shippingFee === 0 ? 'Complimentary' : formatPrice(order.shippingFee)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-5">
                <dt className="text-muted">VAT</dt>
                <dd className="text-[0.66rem] uppercase tracking-[0.1em] text-muted">
                  Included
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-5 border-t border-line pt-3">
                <dt className="text-[0.64rem] font-medium uppercase tracking-[0.14em] text-ink">
                  Total
                </dt>
                <dd className="price-tabular font-serif text-[1.4rem] leading-none text-ink">
                  {formatPrice(order.total)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-10 border border-line bg-cream/50 p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow">What happens next</p>
                <p className="mt-3 max-w-md text-[0.82rem] leading-6 text-muted">
                  In a live boutique, our client care team would confirm your
                  reference, arrange a final inspection and send insured tracking
                  details within one business day.
                </p>
              </div>
              <Button type="button" variant="outline" onClick={() => window.print()}>
                <Printer size={14} strokeWidth={1.4} />
                Print summary
              </Button>
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="border border-line bg-cream/60 p-6">
            <h2 className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink">
              Delivery
            </h2>
            <div className="mt-4 flex gap-3">
              <Truck size={16} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold-deep" />
              <address className="not-italic text-[0.8rem] leading-6 text-muted">
                <span className="block font-medium text-ink">{order.customerName}</span>
                {order.address}
                <br />
                {order.city}
                {order.postalCode ? ` ${order.postalCode}` : ''}
                <br />
                {order.country}
              </address>
            </div>
            <div className="mt-4 border-t border-line pt-4 text-[0.75rem] leading-6 text-muted">
              <p className="flex items-center gap-2">
                <Mail size={12} strokeWidth={1.3} className="text-gold-deep" />
                {order.email}
              </p>
              <p className="mt-1 flex items-center gap-2">
                <MapPin size={12} strokeWidth={1.3} className="text-gold-deep" />
                {order.phone}
              </p>
            </div>
          </div>

          <div className="border border-line bg-cream/60 p-6">
            <h2 className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink">
              Payment
            </h2>
            <p className="mt-3 text-[0.82rem] text-ink">{paymentLabel}</p>
            <p className="mt-2 text-[0.72rem] leading-6 text-muted">
              {order.paymentMethod === 'cod'
                ? 'Payable in VND on delivery. No payment has been taken in this demonstration.'
                : 'Transfer instructions would be sent by email. Dispatch follows cleared funds. No payment has been taken in this demonstration.'}
            </p>
          </div>

          <div className="border border-line bg-canvas p-6">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink">
              Client care
            </p>
            <p className="mt-3 text-[0.76rem] leading-6 text-muted">
              Questions about your order? Write to us and quote {order.id}.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-gold-deep"
            >
              <Mail size={13} strokeWidth={1.4} />
              {site.email}
            </a>
          </div>

          <ButtonLink to="/collections" variant="outline" className="w-full">
            Continue exploring
            <ArrowRight size={14} strokeWidth={1.4} />
          </ButtonLink>
        </aside>
      </div>
    </div>
  )
}
