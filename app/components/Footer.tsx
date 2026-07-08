import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest mb-8 text-gray-900 italic">Om Prime X</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium text-gray-600">
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Om Prime X</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Hållbarhet</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Butiker</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Köpvillkor</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Cookie Policy</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Prime Inspiration</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Returpolicy</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Ångerrätt</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest mb-8 text-gray-900 italic">Kundtjänst</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium text-gray-600">
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">FAQ</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Leverans</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Spåra min order</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Retur, Reklamation & Ångerrätt</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Kontakta oss</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Storleksguide</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Materialguide</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest mb-8 text-gray-900 italic">Sociala Medier</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium text-gray-600">
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">TikTok</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Instagram</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Youtube</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Facebook</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Pinterest</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-widest mb-8 text-gray-900 italic">Shopping</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium text-gray-600">
              <li><Link href="/produkter" className="hover:text-black hover:underline underline-offset-4">Alla produkter</Link></li>
              <li><Link href="/produkter" className="hover:text-black hover:underline underline-offset-4">Bästsäljare</Link></li>
              <li><Link href="/produkter" className="hover:text-black hover:underline underline-offset-4">Nyheter</Link></li>
              <li><Link href="/produkter" className="hover:text-black hover:underline underline-offset-4">Tights</Link></li>
              <li><Link href="/produkter" className="hover:text-black hover:underline underline-offset-4">Kollektioner</Link></li>
              <li><Link href="#" className="hover:text-black hover:underline underline-offset-4">Guider</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-100 gap-8">
          <div className="flex items-center gap-4">
            <Logo className="h-8 w-auto opacity-50 hover:opacity-100 transition" />
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              © 2024 Prime X. Built to move. All rights reserved.
            </p>
          </div>

          <div className="flex gap-6">
             <div className="flex gap-3 grayscale opacity-30 hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer">
                <img src="https://www.svgrepo.com/show/355081/klarna.svg" className="h-4" alt="Klarna" />
                <img src="https://www.svgrepo.com/show/508722/mastercard.svg" className="h-4" alt="Mastercard" />
                <img src="https://www.svgrepo.com/show/508728/visa.svg" className="h-4" alt="Visa" />
              </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
