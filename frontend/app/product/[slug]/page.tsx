import { sanityFetch } from '../../../sanity/lib/live';
import { productBySlugQuery } from '../../../sanity/lib/queries';
import { notFound } from 'next/navigation';
import ProductDetail from './components/ProductDetail';
import Footer from '../../components/Footer';
import ShopHeader from '../../components/ShopHeader';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const { data: product } = await sanityFetch({
    query: productBySlugQuery,
    params: { slug },
  });

  if (!product) {
    notFound();
  }

  return (
    <>
      <ShopHeader />
      <div className="min-h-screen bg-[#dadad6] pt-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
        <ProductDetail product={product} />
      </div>
      <Footer />
    </div>
    </>
  );
}
