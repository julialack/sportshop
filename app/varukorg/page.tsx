import Link from "next/link";
import { products } from "../data/products";

export default function CartPage() {
  // Simulating 1 item in the cart
  const cartItem = products[0];

  return (
    <div className="min-h-screen p-6 md:p-10 max-w-7xl mx-auto">
      <h1 className="text-5xl font-black tracking-tighter uppercase italic mb-10">Din Varukorg</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border p-6 flex gap-6 relative group rounded-sm">
            <div className="w-32 h-40 bg-gray-100 flex-shrink-0 overflow-hidden">
              <img src={cartItem.image} alt={cartItem.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex-grow flex flex-col justify-between py-2">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-black uppercase tracking-tight">{cartItem.name}</h3>
                  <p className="font-bold text-lg">{cartItem.price} kr</p>
                </div>
                <p className="text-gray-500 text-sm mt-1">{cartItem.category}</p>
                <p className="text-gray-400 text-xs mt-4">Storlek: M</p>
              </div>

              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center border border-gray-200">
                  <button className="px-3 py-1 hover:bg-gray-100">-</button>
                  <span className="px-4 py-1 font-bold text-sm">1</span>
                  <button className="px-3 py-1 hover:bg-gray-100">+</button>
                </div>
                <button className="text-gray-400 hover:text-black underline text-xs font-bold uppercase tracking-widest">Ta bort</button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 p-6 border-l-4 border-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black"><path d="M5 18H3c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h15c1.1 0 2 .9 2 2v1"/><path d="M17 9l4 4-4 4"/><path d="m21 13-9 0"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
            <p className="text-sm font-bold">Du har kvalificerat dig för <span className="underline italic">GRATIS FRAKT</span>!</p>
          </div>
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border p-8 rounded-sm sticky top-32">
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 italic">Sammanfattning</h2>

            <div className="space-y-4 text-sm font-medium border-b pb-6 mb-6">
              <div className="flex justify-between">
                <p className="text-gray-600">Delsumma (1 artikel)</p>
                <p>{cartItem.price} kr</p>
              </div>
              <div className="flex justify-between">
                <p className="text-gray-600">Frakt</p>
                <p className="text-[#008a7b] font-bold">GRATIS</p>
              </div>
            </div>

            <div className="flex justify-between items-end mb-10">
              <p className="text-xl font-black uppercase tracking-tighter italic">Total</p>
              <div className="text-right">
                <p className="text-2xl font-black">{cartItem.price} kr</p>
                <p className="text-[10px] text-gray-400">inkl. moms</p>
              </div>
            </div>

            <button className="w-full bg-black text-white py-5 font-black uppercase tracking-widest hover:bg-gray-800 transition flex items-center justify-center gap-3 group shadow-xl">
              TILL KASSAN
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>

            <div className="mt-8 space-y-4 pt-6 border-t">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Vi accepterar</p>
              <div className="flex gap-3 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
                <img src="https://www.svgrepo.com/show/355081/klarna.svg" className="h-6" alt="Klarna" />
                <img src="https://www.svgrepo.com/show/508722/mastercard.svg" className="h-6" alt="Mastercard" />
                <img src="https://www.svgrepo.com/show/508728/visa.svg" className="h-6" alt="Visa" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
