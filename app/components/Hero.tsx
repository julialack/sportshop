import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
        alt="Träningskläder"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-6xl md:text-7xl font-black mb-6 tracking-tighter italic uppercase opacity-70">
          Primex - Built to Move
        </h1>
        <p className="text-xl md:text-2xl mb-10 font-medium">
          Premium träningskläder designade för prestation och komfort.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/produkter" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition text-lg">
            SHOPPA HERR
          </Link>
          <Link href="/produkter" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition text-lg">
            SHOPPA DAM
          </Link>
        </div>
      </div>
    </section>
  );
}
