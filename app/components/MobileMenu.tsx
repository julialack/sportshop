"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="lg:hidden p-2 text-2xl"
        onClick={() => setOpen(true)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm transition-all" onClick={() => setOpen(false)} />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-80 bg-white shadow-2xl z-[101] flex flex-col transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <Link href="/" onClick={() => setOpen(false)}>
            <Logo className="h-10 w-auto" />
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-full transition" onClick={() => setOpen(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8">
          <ul className="flex flex-col gap-6 text-2xl font-black uppercase tracking-tighter">
            <li><Link href="/produkter" onClick={() => setOpen(false)} className="hover:text-gray-500 transition">Herr</Link></li>
            <li><Link href="/produkter" onClick={() => setOpen(false)} className="hover:text-gray-500 transition">Dam</Link></li>
            <li><Link href="/produkter" onClick={() => setOpen(false)} className="hover:text-gray-500 transition">Barn</Link></li>
            <li><Link href="/produkter" onClick={() => setOpen(false)} className="text-red-600 transition">Rea</Link></li>
          </ul>

          <div className="mt-12 pt-8 border-t space-y-6">
            <Link href="/login" onClick={() => setOpen(false)} className="flex items-center gap-3 font-bold text-gray-800 text-lg uppercase tracking-tight">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Logga in
            </Link>
            <Link href="/favoriter" onClick={() => setOpen(false)} className="flex items-center gap-3 font-bold text-gray-800 text-lg uppercase tracking-tight">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              Önskelista
            </Link>
            <Link href="/varukorg" onClick={() => setOpen(false)} className="flex items-center gap-3 font-bold text-gray-800 text-lg uppercase tracking-tight">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              Varukorg
            </Link>
          </div>
        </div>

        <div className="p-8 border-t bg-gray-50">
          <Link href="/login" onClick={() => setOpen(false)} className="w-full bg-black text-white py-4 flex items-center justify-center rounded-sm font-black uppercase tracking-widest hover:bg-gray-800 transition">
            BLI MEDLEM
          </Link>
        </div>
      </div>
    </>
  );
}
