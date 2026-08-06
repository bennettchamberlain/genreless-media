import { sanityFetch } from '../../sanity/lib/live';
import { allProductsQuery } from '../../sanity/lib/queries';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import ShopHeader from '../components/ShopHeader';

const TICKER = 'OBJECTS OF UNCERTAIN ORIGIN — PARE DOWN TO THE ESSENCE — BUT DON\u2019T REMOVE THE POETRY — GENRELESS MEDIA — ';

export default async function ProductsPage() {
  const { data: products } = await sanityFetch({ query: allProductsQuery });

  return (
    <>
      <ShopHeader />
      <div className="min-h-screen bg-[#dadad6] pt-16 flex flex-col font-['Helvetica'] overflow-x-hidden">
        <div className="flex-1">
          {/* Header */}
          <div className="relative border-b-2 border-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative">
              <span className="shop-spin-slow absolute top-10 right-6 lg:right-12 text-5xl lg:text-7xl text-[#fe2e2e] select-none leading-none inline-block">
                ✳
              </span>
              <p className="text-[10px] tracking-[0.4em] text-black/50 mb-3 uppercase">
                Dept. of Tangible Things
              </p>
              <h1 className="text-[18vw] lg:text-[10rem] font-bold uppercase leading-[0.85] text-black -rotate-1 select-none">
                The
                <span className="italic text-[#0052ff]"> Store</span>
              </h1>
              <p className="mt-6 max-w-md text-sm text-black/70 leading-relaxed">
                each object was made, found, or dreamt. all of them are real
                now. take one home before it changes its mind.
              </p>
            </div>
          </div>

          {/* Marquee ticker */}
          <div className="border-b-2 border-black bg-black text-[#dadad6] overflow-hidden py-2 select-none">
            <div className="shop-marquee flex whitespace-nowrap text-xs tracking-[0.3em] uppercase w-max">
              <span>{TICKER}</span>
              <span aria-hidden="true">{TICKER}</span>
            </div>
          </div>

          {/* Products Grid */}
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
            {products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                {products.map((product: any, i: number) => (
                  <div
                    key={product._id}
                    className={
                      i % 3 === 1 ? 'sm:mt-10' : i % 3 === 2 ? 'sm:mt-20 lg:mt-4' : ''
                    }
                  >
                    <ProductCard product={product} index={i} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 border-2 border-dashed border-black/40">
                <p className="text-black/60 italic text-lg">
                  the shelves are empty. the objects will return when they are ready.
                </p>
              </div>
            )}

            {/* Marginalia */}
            {products && products.length > 0 && (
              <p className="mt-16 text-[10px] tracking-[0.35em] uppercase text-black/40 text-right">
                fig. 1–{products.length} / all objects shown at actual size in dreams only
              </p>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
