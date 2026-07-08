import { products } from "../../data/products";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto rounded-lg object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-gray-500 uppercase tracking-widest text-sm mb-2">{product.category}</p>
          <h1 className="text-5xl font-extrabold mb-4">{product.name}</h1>
          <p className="text-3xl font-bold mb-6 text-indigo-600">{product.price} kr</p>

          <div className="mb-8">
            <h3 className="font-semibold mb-2">Beskrivning</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <button className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition shadow-lg">
              Lägg i varukorg
            </button>
            <button className="border border-gray-300 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition">
              Spara till önskelistan
            </button>
          </div>

          <div className="mt-12 border-t pt-8 grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-bold">Fri frakt</p>
              <p className="text-gray-500">På alla order över 500 kr</p>
            </div>
            <div>
              <p className="font-bold">30 dagars öppet köp</p>
              <p className="text-gray-500">Retur i butik eller via ombud</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
