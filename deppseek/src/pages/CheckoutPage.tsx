import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  ChevronRight,
  Landmark,
  Lock,
  ShoppingBag,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getCartLines, getCartSubtotal } from '../lib/catalog'
import { formatPrice, generateOrderId, isValidEmail } from '../lib/utils'
import { useAccountStore } from '../store/account'
import { useCartStore } from '../store/cart'
import { useOrdersStore } from '../store/orders'
import type { Order } from '../types'
import { Button, ButtonLink } from '../components/ui/Button'
import { SmartImage } from '../components/ui/SmartImage'

const countries = ['Vietnam', 'Singapore', 'Japan', 'Hong Kong', 'France']

type PaymentMethod = Order['paymentMethod']

interface FormState {
  email: string
  phone: string
  fullName: string
  address: string
  city: string
  postalCode: string
  country: string
  giftNote: string
  paymentMethod: PaymentMethod
  agreed: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

export function CheckoutPage() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const user = useAccountStore((state) => state.user)
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const addOrder = useOrdersStore((state) => state.addOrder)

  const lines = getCartLines(items)
  const subtotal = getCartSubtotal(items)

  const [form, setForm] = useState<FormState>({
    email: user?.email ?? '',
    phone: '',
    fullName: user?.name ?? '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Vietnam',
    giftNote: '',
    paymentMethod: 'cod',
    agreed: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const total = useMemo(() => subtotal, [subtotal])

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 8) next.phone = 'Enter a valid phone number.'
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.'
    if (form.address.trim().length < 6) next.address = 'Enter your delivery address.'
    if (form.city.trim().length < 2) next.city = 'Enter your city or province.'
    if (!form.agreed) next.agreed = 'Please accept the terms of sale to continue.'
    return next
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0]
      const field = document.getElementById(`checkout-${firstKey}`)
      field?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      if (field instanceof HTMLInputElement) field.focus({ preventScroll: true })
      return
    }

    const orderId = generateOrderId()
    const order: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      email: form.email.trim(),
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      country: form.country,
      items: lines.map(({ item, product }) => ({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        image: product.images[0],
        unitPrice: product.price,
        quantity: item.quantity,
      })),
      subtotal,
      shippingFee: 0,
      total,
      paymentMethod: form.paymentMethod,
      status: 'confirmed',
    }

    addOrder(order)
    clearCart()
    navigate(`/order-confirmation/${orderId}`)
  }

  if (lines.length === 0) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
          <ShoppingBag size={24} strokeWidth={1.1} />
        </span>
        <h1 className="mt-6 font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-tight text-ink">
          Your bag is empty.
        </h1>
        <p className="mt-3 max-w-sm text-[0.86rem] leading-6 text-muted">
          Add a piece to your bag before proceeding to checkout. Your selection is
          saved in this browser.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <ButtonLink to="/collections">
            Explore the collection
            <ArrowRight size={14} strokeWidth={1.4} />
          </ButtonLink>
          <ButtonLink to="/wishlist" variant="outline">
            View wishlist
          </ButtonLink>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x py-6">
          <div className="flex flex-wrap items-center gap-2 text-[0.56rem] uppercase tracking-[0.16em] text-muted">
            <Link to="/cart" className="transition-colors hover:text-ink">
              Bag
            </Link>
            <ChevronRight size={11} strokeWidth={1.4} />
            <span className="text-ink">Information</span>
            <ChevronRight size={11} strokeWidth={1.4} className="text-line" />
            <span className="text-muted/50">Confirmation</span>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-serif text-[clamp(2.6rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Secure <em className="font-light italic text-gold-deep">checkout.</em>
            </h1>
            <Link to="/cart" className="link-underline">
              <ArrowLeft size={12} strokeWidth={1.4} />
              Return to bag
            </Link>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="container-x mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-12"
      >
        <div className="space-y-9 lg:col-span-7">
          <section aria-labelledby="checkout-contact">
            <div className="flex items-baseline gap-3 border-b border-line pb-3">
              <span className="font-serif text-[1.2rem] italic text-gold-deep">01</span>
              <h2
                id="checkout-contact"
                className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink"
              >
                Contact information
              </h2>
              {!user && (
                <Link
                  to="/account"
                  className="ml-auto text-[0.58rem] uppercase tracking-[0.1em] text-muted underline underline-offset-2 transition-colors hover:text-ink"
                >
                  Have an account?
                </Link>
              )}
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <Field id="checkout-email" label="Email address" error={errors.email}>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  className="field-line"
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                />
              </Field>
              <Field id="checkout-phone" label="Phone number" error={errors.phone}>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  className="field-line"
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="+84 90 000 0000"
                />
              </Field>
            </div>
          </section>

          <section aria-labelledby="checkout-delivery">
            <div className="flex items-baseline gap-3 border-b border-line pb-3">
              <span className="font-serif text-[1.2rem] italic text-gold-deep">02</span>
              <h2
                id="checkout-delivery"
                className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink"
              >
                Delivery address
              </h2>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-5">
              <Field id="checkout-fullName" label="Full name" error={errors.fullName}>
                <input
                  id="checkout-fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) => update('fullName', event.target.value)}
                  className="field-line"
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Your full name"
                />
              </Field>

              <Field id="checkout-address" label="Street address" error={errors.address}>
                <input
                  id="checkout-address"
                  type="text"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(event) => update('address', event.target.value)}
                  className="field-line"
                  aria-invalid={Boolean(errors.address)}
                  placeholder="House number, street, district"
                />
              </Field>

              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <Field id="checkout-city" label="City / Province" error={errors.city}>
                  <input
                    id="checkout-city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(event) => update('city', event.target.value)}
                    className="field-line"
                    aria-invalid={Boolean(errors.city)}
                    placeholder="Ho Chi Minh City"
                  />
                </Field>
                <Field
                  id="checkout-postalCode"
                  label="Postal code (optional)"
                  error={errors.postalCode}
                >
                  <input
                    id="checkout-postalCode"
                    type="text"
                    autoComplete="postal-code"
                    value={form.postalCode}
                    onChange={(event) => update('postalCode', event.target.value)}
                    className="field-line"
                    placeholder="700000"
                  />
                </Field>
              </div>

              <Field id="checkout-country" label="Country" error={errors.country}>
                <select
                  id="checkout-country"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={(event) => update('country', event.target.value)}
                  className="field-line"
                >
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5 flex items-start gap-3 border border-line bg-cream/50 px-4 py-3.5">
              <Check size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-deep" />
              <div>
                <p className="text-[0.66rem] font-medium uppercase tracking-[0.1em] text-ink">
                  Complimentary insured delivery
                </p>
                <p className="mt-1 text-[0.7rem] leading-5 text-muted">
                  Dispatched within 1–2 business days, signature required on arrival.
                  {form.country !== 'Vietnam' &&
                    ' International orders may be subject to local duties.'}
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="checkout-payment">
            <div className="flex items-baseline gap-3 border-b border-line pb-3">
              <span className="font-serif text-[1.2rem] italic text-gold-deep">03</span>
              <h2
                id="checkout-payment"
                className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink"
              >
                Payment
              </h2>
            </div>

            <div className="mt-5 grid gap-2.5">
              {[
                {
                  value: 'cod' as const,
                  icon: Banknote,
                  title: 'Cash on delivery',
                  copy: 'Pay in VND when your watch arrives. Available within Vietnam.',
                },
                {
                  value: 'bank-transfer' as const,
                  icon: Landmark,
                  title: 'Bank transfer',
                  copy: 'Transfer details are provided after confirmation. Dispatch follows cleared funds.',
                },
              ].map((method) => {
                const active = form.paymentMethod === method.value
                const Icon = method.icon
                return (
                  <label
                    key={method.value}
                    className={`flex cursor-pointer items-start gap-3.5 border p-4 transition-colors ${
                      active
                        ? 'border-ink bg-cream/70'
                        : 'border-line bg-transparent hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      value={method.value}
                      checked={active}
                      onChange={() => update('paymentMethod', method.value)}
                      className="mt-1 h-3.5 w-3.5 accent-[#a68a5b]"
                    />
                    <Icon
                      size={18}
                      strokeWidth={1.2}
                      className={active ? 'mt-0.5 text-gold-deep' : 'mt-0.5 text-muted'}
                    />
                    <span>
                      <span className="block text-[0.72rem] font-medium uppercase tracking-[0.1em] text-ink">
                        {method.title}
                      </span>
                      <span className="mt-1 block text-[0.73rem] leading-5 text-muted">
                        {method.copy}
                      </span>
                    </span>
                  </label>
                )
              })}
            </div>
          </section>

          <section aria-labelledby="checkout-gift">
            <div className="flex items-baseline gap-3 border-b border-line pb-3">
              <span className="font-serif text-[1.2rem] italic text-gold-deep">04</span>
              <h2
                id="checkout-gift"
                className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink"
              >
                Gift note (optional)
              </h2>
            </div>
            <div className="mt-5">
              <label htmlFor="checkout-giftNote" className="sr-only">
                Gift note
              </label>
              <textarea
                id="checkout-giftNote"
                value={form.giftNote}
                onChange={(event) => update('giftNote', event.target.value)}
                rows={3}
                maxLength={220}
                placeholder="A message to be written by hand and placed in the case."
                className="field-line resize-none"
              />
              <p className="mt-2 text-right text-[0.6rem] text-muted/60">
                {form.giftNote.length} / 220
              </p>
            </div>
          </section>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-[0.74rem] leading-6 text-muted">
              <input
                id="checkout-agreed"
                type="checkbox"
                checked={form.agreed}
                onChange={(event) => update('agreed', event.target.checked)}
                aria-invalid={Boolean(errors.agreed)}
                className="mt-1.5 h-3.5 w-3.5 accent-[#a68a5b]"
              />
              <span>
                I agree to the{' '}
                <Link
                  to="/care/terms"
                  className="text-ink underline underline-offset-2 hover:text-gold-deep"
                >
                  terms of sale
                </Link>{' '}
                and understand this is a demonstration storefront — no payment will
                be taken and no goods will be shipped.
              </span>
            </label>
            {errors.agreed && (
              <p className="mt-2 text-[0.68rem] text-danger" role="alert">
                {errors.agreed}
              </p>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-line bg-cream/60 lg:sticky lg:top-[108px]">
            <div className="border-b border-line px-5 py-5 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-[1.6rem] leading-none text-ink">
                  Your selection
                </h2>
                <span className="text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                  {lines.length} {lines.length === 1 ? 'piece' : 'pieces'}
                </span>
              </div>
            </div>

            <ul className="divide-y divide-line px-5 sm:px-6">
              {lines.map(({ item, product }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <Link
                    to={`/product/${product.slug}`}
                    className="block w-[62px] shrink-0"
                    aria-label={`View ${product.name}`}
                  >
                    <span className="block aspect-[4/5] overflow-hidden bg-stone">
                      <SmartImage src={product.images[0]} alt={product.name} sizes="62px" />
                    </span>
                  </Link>
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.48rem] font-medium uppercase tracking-[0.16em] text-muted">
                        {product.brand}
                      </p>
                      <p className="mt-0.5 font-serif text-[1.05rem] leading-tight text-ink">
                        {product.name}
                      </p>
                      <p className="mt-1 text-[0.6rem] text-muted">Qty {item.quantity}</p>
                    </div>
                    <span className="price-tabular shrink-0 text-[0.72rem] text-ink">
                      {formatPrice(product.price * item.quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-5 sm:px-6">
              <dl className="space-y-2.5 text-[0.76rem]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="price-tabular text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Insured delivery</dt>
                  <dd className="text-[0.66rem] uppercase tracking-[0.1em] text-success">
                    Complimentary
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">VAT</dt>
                  <dd className="text-[0.66rem] uppercase tracking-[0.1em] text-muted">
                    Included
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <span className="text-[0.64rem] font-medium uppercase tracking-[0.16em] text-ink">
                  Total
                </span>
                <span className="price-tabular font-serif text-[1.65rem] leading-none text-ink">
                  {formatPrice(total)}
                </span>
              </div>

              <Button type="submit" size="lg" className="mt-5 w-full">
                Place order
                <Lock size={14} strokeWidth={1.4} />
              </Button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[0.6rem] text-muted">
                <Lock size={10} strokeWidth={1.4} />
                Simulated checkout · No payment is processed
              </p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-[0.66rem] text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
