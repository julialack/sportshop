import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Categories from "./components/Categories";
import { products } from "./data/products";

export default function Home() {
  return (
    <>
      <Hero />

      <Categories />

      <section className="p-10 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Populära produkter</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-gray-100 py-16 px-10 text-center mt-10">
        <h2 className="text-4xl font-bold mb-4">Gå med i vår klubb</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Få 15% rabatt på ditt första köp och exklusiv tillgång till nya kollektioner.
        </p>
        <div className="flex justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Din e-postadress"
            className="px-4 py-3 border border-gray-300 rounded-l w-full outline-none focus:ring-2 focus:ring-black"
          />
          <button className="bg-black text-white px-6 py-3 rounded-r font-bold hover:bg-gray-800 transition">
            PRENUMERERA
          </button>
        </div>
      </section>
    </>
  );
}
