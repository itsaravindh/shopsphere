import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import ProductSection from '../components/products/ProductSection'
import Newsletter from '../components/layout/Newsletter'
import SafeImage from '../components/common/SafeImage'
import { ErrorState } from '../components/common/StateMessage'
import { useCategories } from '../hooks/useCategories'
import { useFetch } from '../hooks/useFetch'
import { usePageTitle } from '../hooks/usePageTitle'
import { getCategoryImages } from '../services/productService'
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants'
import { formatPrice } from '../utils/format'

const PERKS = [
  { Icon: Truck, title: 'Free shipping', text: `On orders of ${formatPrice(FREE_SHIPPING_THRESHOLD)}+` },
  { Icon: RotateCcw, title: 'Easy returns', text: 'Policy shown per product' },
  { Icon: ShieldCheck, title: 'Safe demo', text: 'No real payments taken' },
  { Icon: Headset, title: 'Always on', text: 'Shop any time, anywhere' },
]

const PROMOS = [
  {
    title: 'Upgrade your tech',
    text: 'Laptops built for work and play.',
    category: 'laptops',
    style: 'from-navy-900 to-indigo-700',
  },
  {
    title: 'Refresh your space',
    text: 'Furniture that makes a room yours.',
    category: 'furniture',
    style: 'from-indigo-700 to-violet-600',
  },
]

function Hero({ images }) {
  return (
    <section className="container-page pt-6">
      <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-linear-to-br from-navy-950 via-navy-900 to-indigo-800 px-6 py-10 sm:px-12 sm:py-16 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-200 uppercase">
            Season of savings
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Everything you love, in one sphere.
          </h1>
          <p className="mt-4 max-w-md text-indigo-100">
            Discover beauty, tech, fashion and home essentials with discounts across the store.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn bg-white text-navy-900 hover:bg-indigo-50">
              Shop now <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/products?sort=rating"
              className="btn border border-white/30 text-white hover:bg-white/10"
            >
              Top rated
            </Link>
          </div>
        </div>
        <div className="hidden grid-cols-2 gap-4 lg:grid">
          {['laptops', 'womens-bags', 'fragrances', 'mens-shoes'].map((slug) => (
            <Link
              key={slug}
              to={`/products?category=${slug}`}
              aria-label={`Shop ${slug.replace('-', ' ')}`}
              className="aspect-4/3 rounded-2xl bg-white/95 transition duration-300 hover:-translate-y-1"
            >
              {images ? (
                <SafeImage src={images[slug]} alt="" className="h-full w-full p-4" />
              ) : (
                <div className="skeleton h-full" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryShowcase({ images }) {
  const { categories, loading, error, retry } = useCategories()

  return (
    <section className="container-page">
      <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Shop by category</h2>
      {error ? (
        <ErrorState error={error} onRetry={retry} />
      ) : (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {loading &&
            Array.from({ length: 12 }, (_, index) => (
              <li key={index} className="skeleton aspect-square" />
            ))}
          {categories.slice(0, 12).map(({ slug, name }) => (
            <li key={slug} className="min-w-0">
              <Link to={`/products?category=${slug}`} className="group block text-center">
                <div className="aspect-square rounded-2xl bg-slate-50 transition group-hover:bg-indigo-50">
                  <SafeImage
                    src={images?.[slug]}
                    alt=""
                    className="h-full w-full rounded-2xl p-3 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 block text-xs font-semibold text-navy-900 sm:text-sm">
                  {name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function Home() {
  usePageTitle()
  const fetchImages = useCallback(() => getCategoryImages(), [])
  const { data: images } = useFetch(fetchImages)

  return (
    <div className="space-y-16">
      <div className="space-y-6">
        <Hero images={images} />
        <ul className="container-page grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PERKS.map(({ Icon, title, text }) => (
            <li key={title} className="card flex items-center gap-3 p-4">
              <Icon className="size-6 shrink-0 text-indigo-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy-900">{title}</p>
                <p className="text-xs text-slate-500">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ProductSection
        title="Featured products"
        subtitle="Highest rated by our shoppers"
        sortBy="rating"
        link="/products?sort=rating"
      />
      <CategoryShowcase images={images} />
      {/* DummyJSON has no sales data, so the biggest discounts stand in for best sellers. */}
      <ProductSection
        title="Best sellers"
        subtitle="Popular deals with the biggest savings"
        sortBy="discountPercentage"
      />

      <section className="container-page grid gap-4 md:grid-cols-2">
        {PROMOS.map(({ title, text, category, style }) => (
          <Link
            key={category}
            to={`/products?category=${category}`}
            className={`group flex items-center justify-between gap-4 rounded-3xl bg-linear-to-br p-7 transition hover:shadow-lift ${style}`}
          >
            <div>
              <h2 className="text-2xl font-extrabold text-white">{title}</h2>
              <p className="mt-1 text-sm text-indigo-100">{text}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Shop now <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </div>
            <div className="size-28 shrink-0 rounded-2xl bg-white/90 sm:size-36">
              <SafeImage src={images?.[category]} alt="" className="h-full w-full p-2" />
            </div>
          </Link>
        ))}
      </section>

      {/* The highest product IDs are the most recently added entries. */}
      <ProductSection title="New arrivals" subtitle="The latest additions to the store" sortBy="id" />
      <Newsletter />
    </div>
  )
}
