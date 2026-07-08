"use client";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { useState } from "react";
import Logo from "./Logo";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    { name: "Herr", href: "/produkter" },
    { name: "Dam", href: "/produkter" },
    { name: "Barn", href: "/produkter" },
    { name: "Sporter", href: "/produkter" },
    { name: "Rea", href: "/produkter", color: "text-red-600" },
  ];

  const menuContent: Record<string, any> = {
    "Herr": {
      categories: [
        { title: "Kläder", items: ["T-shirts", "Shorts", "Byxor", "Jackor", "Träningsställ"] },
        { title: "Skor", items: ["Löpning", "Gym", "Fotboll", "Sneakers"] },
        { title: "Accessoarer", items: ["Väskor", "Kepsar", "Strumpor", "Utrustning"] }
      ],
      featured: { title: "Nyheter för Herr", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80" }
    },
    "Dam": {
      categories: [
        { title: "Kläder", items: ["Tights", "Sport-BH", "Toppar", "Mjukiskläder"] },
        { title: "Skor", items: ["Löpning", "Yoga", "Träning", "Sandaler"] },
        { title: "Accessoarer", items: ["Väskor", "Hårband", "Mattor"] }
      ],
      featured: { title: "Yoga Essentials", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" }
    },
    "Barn": {
      categories: [
        { title: "Pojkar", items: ["Kläder", "Skor", "Fotboll"] },
        { title: "Flickor", items: ["Kläder", "Skor", "Gymnastik"] },
        { title: "Spädbarn", items: ["Set", "Skor"] }
      ],
      featured: { title: "Skolstart", img: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&q=80" }
    },
    "Sporter": {
      categories: [
        { title: "Bollsport", items: ["Fotboll", "Basket", "Padel", "Tennis"] },
        { title: "Träning", items: ["Gym", "Crossfit", "Yoga"] },
        { title: "Outdoor", items: ["Löpning", "Vandring"] }
      ],
      featured: { title: "Padel Center", img: "https://images.unsplash.com/photo-1626224580175-340ad0e3a20a?w=400&q=80" }
    },
    "Rea": {
      categories: [
        { title: "Herr", items: ["Se alla deals"] },
        { title: "Dam", items: ["Se alla deals"] },
        { title: "Barn", items: ["Se alla deals"] }
      ],
      featured: { title: "Sista chansen", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" }
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white" onMouseLeave={() => setActiveDropdown(null)}>
      {/* Top Utility Bar */}
      <div className="bg-white py-2 px-10 hidden md:flex justify-end gap-6 text-[11px] font-medium text-gray-500 border-b border-gray-100">
        <Link href="#" className="hover:text-black">hitta butik</Link>
        <Link href="#" className="hover:text-black">hjälp</Link>
        <Link href="/login" className="hover:text-black font-bold text-black">Logga in</Link>
      </div>

      {/* Main Navbar */}
      <nav className="flex items-center justify-between py-0 px-6 md:px-10 border-b border-gray-100 h-16 relative">
        <div className="flex-shrink-0">
          <Link href="/" className="group flex items-center h-16">
            <Logo className="h-10 w-auto" />
          </Link>
        </div>

        <div className="hidden md:flex items-center flex-grow justify-end gap-6 h-full">
          <ul className="flex gap-5 text-[14px] font-black uppercase tracking-tight items-center text-gray-900 h-full">
            {navLinks.map((link) => (
              <li
                key={link.name}
                className="h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(link.name)}
              >
                <Link
                  href={link.href}
                  className={`h-full flex items-center border-b-2 border-transparent hover:border-black transition-all pt-0.5 ${link.color || ""}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center bg-[#eceff1] rounded-sm px-3 h-10 w-48 xl:w-56 group border border-transparent focus-within:bg-white focus-within:border-gray-300 transition-all">
            <input
              type="text"
              placeholder="Sök"
              className="bg-transparent text-sm w-full outline-none font-medium text-gray-700"
            />
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>

          <div className="flex items-center gap-1">
            <Link href="/login" className="p-2 hover:bg-gray-100 rounded-full transition text-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </Link>
            <Link href="/favoriter" className="p-2 hover:bg-gray-100 rounded-full transition text-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </Link>
            <Link href="/varukorg" className="relative p-2 hover:bg-gray-100 rounded-full transition text-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span className="absolute top-2 right-1.5 bg-[#008a7b] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">1</span>
            </Link>
          </div>
        </div>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </nav>

      {/* Mega Menu Overlay */}
      <div
        className={`absolute left-0 right-0 bg-white border-b shadow-2xl transition-all duration-300 ease-in-out origin-top z-40 overflow-hidden ${
          activeDropdown ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {activeDropdown && menuContent[activeDropdown] && (
          <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-4 gap-12">
            {menuContent[activeDropdown].categories.map((cat: any) => (
              <div key={cat.title}>
                <h3 className="font-black text-sm mb-6 uppercase tracking-widest text-gray-900">{cat.title}</h3>
                <ul className="flex flex-col gap-3 font-medium text-[14px] text-gray-600">
                  {cat.items.map((item: string) => (
                    <li key={item}><Link href="/produkter" className="hover:underline hover:text-black">{item}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col">
               <div className="relative aspect-video rounded-lg overflow-hidden mb-4 group cursor-pointer">
                  <img
                    src={menuContent[activeDropdown].featured.img}
                    alt={menuContent[activeDropdown].featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition" />
               </div>
               <h4 className="font-black text-sm uppercase tracking-tight">{menuContent[activeDropdown].featured.title}</h4>
               <Link href="/produkter" className="text-xs font-bold underline mt-2">Shoppa nu</Link>
            </div>
          </div>
        )}
      </div>

      {/* Promotion Bar */}
      <div className="bg-[#eceff1] py-2 px-4 text-center border-b border-gray-200 relative z-30">
        <p className="text-[13px] font-medium text-gray-800 flex items-center justify-center gap-4">
          Upp till 30 % rabatt: Sommaren är här, och detsamma gäller våra sommardeals.*
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </p>
      </div>
    </header>
  );
}
