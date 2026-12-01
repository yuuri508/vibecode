import {
  ArrowRight,
  ChevronRight,
  Heart,
  LogOut,
  Package,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate, formatPrice, getInitials } from '../lib/utils'
import { useAccountStore } from '../store/account'
import { useOrdersStore } from '../store/orders'
import { useToastStore } from '../store/toast'
import { useUIStore } from '../store/ui'
import { useWishlistStore } from '../store/wishlist'
import { Button, ButtonLink } from '../components/ui/Button'
import { SmartImage } from '../components/ui/SmartImage'

export function AccountPage() {
  useDocumentTitle('Your account')
  const user = useAccountStore((state) => state.user)
  const signOut = useAccountStore((state) => state.signOut)
  const orders = useOrdersStore((state) => state.orders)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const openAuth = useUIStore((state) => state.openAuth)
  const addToast = useToastStore((state) => state.addToast)

  const savedProducts = wishlistIds.flatMap((id) => {
    const product = getProductById(id)
    return product ? [product] : []
  })

  const handleSignOut = () => {
    signOut()
    addToast({
      title: 'You have been signed out',
      description: 'Your bag, wishlist and local orders remain in this browser.',
    })
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} />
          <span className="text-ink">Account</span>
        </div>
        <div className="container-x pb-9 pt-6 sm:pb-12">
          <p className="eyebrow">The private cabinet</p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.025em] text-ink">
            {user ? (
              <>
                Welcome back,{' '}
                <em className="font-light italic text-gold-deep">
                  {user.name.split(' ')[0]}.
                </em>
              </>
            ) : (
              <>
                Your <em className="font-light italic text-gold-deep">account.</em>
              </>
            )}
          </h1>
        </div>
      </div>

      {!user ? (
        <div className="container-x mt-8 sm:mt-10">
          <div className="grid overflow-hidden border border-line lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <img
                src="/images/heritage-boutique.webp"
                alt="The Chronos boutique interior in Saigon"
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[0.5rem] font-medium uppercase tracking-[0.22em] text-gold-soft">
                  Chronos Saigon
                </p>
                <p className="mt-2 font-serif text-[1.6rem] leading-tight text-cream">
                  A quiet room, a pot of tea,
                  <br />
                  and time to decide.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
                <UserRound size={20} strokeWidth={1.2} />
              </span>
              <h2 className="mt-6 font-serif text-[2rem] leading-tight text-ink sm:text-[2.4rem]">
                Keep your selection close.
              </h2>
              <p className="mt-3 text-[0.86rem] leading-6 text-muted">
                Sign in to see your wishlist, review local orders and keep your details
                ready for a private appointment. No password is stored and nothing is
                sent to a server.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  'Save references for another day',
                  'Follow orders placed in this browser',
                  'A single place for your client details',
                ].map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-[0.78rem] text-muted"
                  >
                    <ShieldCheck size={13} strokeWidth={1.4} className="text-gold-deep" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Button type="button" className="mt-7 self-start" onClick={openAuth}>
                Sign in or create an account
                <ArrowRight size={14} strokeWidth={1.4} />
              </Button>
              <p className="mt-4 text-[0.62rem] leading-5 text-muted/70">
                Demonstration access. Any valid-looking email and a six-character
                password will work.
              </p>
            </div>
          </div>

          {orders.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h2 className="text-[0.66rem] font-medium uppercase tracking-[0.18em] text-ink">
                  Orders placed in this browser
                </h2>
                <span className="text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                  {orders.length} total
                </span>
              </div>
              <OrderList orders={orders} />
            </div>
          )}
        </div>
      ) : (
        <div className="container-x mt-8 sm:mt-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-8">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    label: 'Orders',
                    value: String(orders.length).padStart(2, '0'),
                    icon: Package,
                  },
                  {
                    label: 'Saved pieces',
                    value: String(savedProducts.length).padStart(2, '0'),
                    icon: Heart,
                  },
                  {
                    label: 'Account status',
                    value: 'Active',
                    icon: ShieldCheck,
                  },
                ].map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} className="border border-line bg-cream/50 p-5">
                      <Icon size={16} strokeWidth={1.2} className="text-gold-deep" />
                      <p className="mt-4 font-serif text-[2rem] leading-none text-ink">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-[0.54rem] font-medium uppercase tracking-[0.18em] text-muted">
                        {stat.label}
                      </p>
                    </div>
                  )
                })}
              </div>

              <section className="mt-10">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <h2 className="text-[0.66rem] font-medium uppercase tracking-[0.18em] text-ink">
                    Order history
                  </h2>
                  {orders.length > 0 && (
                    <span className="text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                      {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                    </span>
                  )}
                </div>

                {orders.length > 0 ? (
                  <OrderList orders={orders} />
                ) : (
                  <div className="mt-5 flex flex-col items-start justify-between gap-5 border border-line bg-cream/50 p-6 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-serif text-[1.5rem] text-ink">No orders yet.</p>
                      <p className="mt-1.5 text-[0.8rem] text-muted">
                        When you place an order, its full record will appear here.
                      </p>
                    </div>
                    <ButtonLink to="/collections" variant="outline">
                      Explore the collection
                      <ArrowRight size={14} strokeWidth={1.4} />
                    </ButtonLink>
                  </div>
                )}
              </section>

              <section className="mt-10">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <h2 className="text-[0.66rem] font-medium uppercase tracking-[0.18em] text-ink">
                    Saved pieces
                  </h2>
                  <Link to="/wishlist" className="link-underline">
                    Full wishlist
                    <ArrowRight size={12} strokeWidth={1.4} />
                  </Link>
                </div>

                {savedProducts.length > 0 ? (
                  <ul className="mt-4 divide-y divide-line">
                    {savedProducts.slice(0, 3).map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/product/${product.slug}`}
                          className="group flex items-center gap-4 py-3.5"
                        >
                          <span className="block h-[62px] w-12 shrink-0 overflow-hidden bg-stone">
                            <SmartImage
                              src={product.images[0]}
                              alt={product.name}
                              sizes="48px"
                              className="transition-transform duration-500 group-hover:scale-105"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.48rem] uppercase tracking-[0.16em] text-muted">
                              {product.brand}
                            </span>
                            <span className="mt-0.5 block font-serif text-[1.1rem] text-ink transition-colors group-hover:text-gold-deep">
                              {product.name}
                            </span>
                          </span>
                          <span className="price-tabular hidden text-[0.7rem] text-muted sm:block">
                            {formatPrice(product.price)}
                          </span>
                          <ArrowRight
                            size={13}
                            strokeWidth={1.3}
                            className="shrink-0 text-muted transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 border border-line bg-cream/40 px-5 py-6 text-[0.8rem] text-muted">
                    Nothing saved yet. Tap the heart on a piece to keep it close.
                  </p>
                )}
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-line bg-cream/60 p-6">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-serif text-[1.2rem] text-gold-deep">
                    {getInitials(user.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[1.25rem] leading-tight text-ink">
                      {user.name}
                    </p>
                    <p className="mt-0.5 truncate text-[0.68rem] text-muted">{user.email}</p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[0.72rem]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Account</dt>
                    <dd className="text-ink">Private client</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Stored</dt>
                    <dd className="text-ink">This browser only</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Password</dt>
                    <dd className="text-ink">Not stored</dd>
                  </div>
                </dl>

                <Button
                  type="button"
                  variant="outline"
                  className="mt-5 w-full"
                  onClick={handleSignOut}
                >
                  <LogOut size={14} strokeWidth={1.4} />
                  Sign out
                </Button>
              </div>

              <div className="mt-4 border border-line bg-canvas p-6">
                <p className="eyebrow">A private viewing</p>
                <p className="mt-3 font-serif text-[1.55rem] leading-snug text-ink">
                  See a reference on your wrist.
                </p>
                <p className="mt-2 text-[0.78rem] leading-6 text-muted">
                  Appointments are available in Saigon and Hanoi, or by video.
                </p>
                <ButtonLink to="/contact" variant="text" className="mt-3">
                  Arrange a visit
                  <ArrowRight size={13} strokeWidth={1.4} />
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  )
}

function OrderList({
  orders,
}: {
  orders: ReturnType<typeof useOrdersStore.getState>['orders']
}) {
  return (
    <ul className="divide-y divide-line">
      {orders.map((order) => (
        <li key={order.id} className="py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[0.56rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                {order.id}
              </p>
              <p className="mt-1 text-[0.72rem] text-muted">
                {formatDate(order.createdAt)} · {order.items.length}{' '}
                {order.items.length === 1 ? 'piece' : 'pieces'}
              </p>
            </div>
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.1em] text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                Confirmed
              </span>
              <span className="price-tabular text-[0.78rem] text-ink">
                {formatPrice(order.total)}
              </span>
              <Link
                to={`/order-confirmation/${order.id}`}
                className="inline-flex items-center gap-1 text-[0.58rem] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:text-gold-deep"
              >
                View
                <ArrowRight size={12} strokeWidth={1.4} />
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
