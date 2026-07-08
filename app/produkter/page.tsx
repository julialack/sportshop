"use client";

import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Alla");

  const categories = ["Alla", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = selectedCategory === "Alla"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="p-10 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight uppercase mb-2">Våra Produkter</h1>
          <p className="text-gray-500">Hitta de perfekta kläderna för din träning.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-bold text-sm transition ${
                selectedCategory === cat
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500">Inga produkter hittades i denna kategori.</p>
        </div>
      )}
    </div>
  );
}
