import Link from "next/link";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function FavoritesPage() {
  // Simulating that the first 2 products are favorited
  const favoriteProducts = products.slice(0, 2);

  return (
    <div className="min-h-screen p-10 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-black tracking-tighter uppercase italic mb-2">Mina Favoriter</h1>
        <p className="text-gray-500 font-medium">{favoriteProducts.length} Sparade produkter</p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favoriteProducts.map((p) => (
            <div key={p.id} className="relative group">
              <button className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </button>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <svg className="mx-auto h-12 w-12 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 className="text-2xl font-bold mb-4">Du har inga favoriter än.</h2>
          <p className="text-gray-500 mb-8">Spara produkter du gillar så hittar du dem enkelt här nästa gång.</p>
          <Link href="/produkter" className="bg-black text-white px-8 py-4 font-black uppercase tracking-widest hover:bg-gray-800 transition">
            UTFORSKA PRODUKTER
          </Link>
        </div>
      )}

      {/* Recommended section */}
      <div className="mt-20 pt-10 border-t">
        <h2 className="text-2xl font-black uppercase tracking-tight mb-8">Kanske gillar du också</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.slice(2, 6).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
