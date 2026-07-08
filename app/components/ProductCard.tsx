import Link from "next/link";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white flex flex-col">
      <Link href={`/product/${product.id}`} className="block overflow-hidden rounded mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover hover:scale-105 transition duration-300"
        />
      </Link>
      <div className="flex-grow">
        <Link href={`/product/${product.id}`}>
          <h2 className="font-semibold text-lg hover:text-gray-600 transition">{product.name}</h2>
        </Link>
        <p className="text-gray-600 font-medium">{product.price} kr</p>
      </div>
      <button className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition">
        Lägg i varukorg
      </button>
    </div>
  );
}
