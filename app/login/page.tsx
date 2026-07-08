import Link from "next/link";
import Logo from "../components/Logo";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-[400px]">
        <div className="flex flex-col items-center mb-10">
          <Logo className="h-16 w-auto mb-4" />
          <h1 className="text-3xl font-black uppercase tracking-tighter italic">Logga in på Prime X</h1>
          <p className="text-gray-500 mt-2 text-center text-sm">
            Bli medlem för att få exklusiva erbjudanden och spara dina favoriter.
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest mb-2 text-gray-900">
              E-postadress *
            </label>
            <input
              type="email"
              className="w-full px-4 py-4 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-all font-medium"
              placeholder="din@epost.se"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest mb-2 text-gray-900">
              Lösenord *
            </label>
            <input
              type="password"
              className="w-full px-4 py-4 bg-gray-50 border border-gray-200 focus:border-black focus:bg-white outline-none transition-all font-medium"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 accent-black" />
              <span className="text-gray-600 group-hover:text-black">Kom ihåg mig</span>
            </label>
            <Link href="#" className="font-bold underline text-xs uppercase tracking-tighter">Glömt lösenord?</Link>
          </div>

          <button className="w-full bg-black text-white py-5 font-black uppercase tracking-widest hover:bg-gray-800 transition shadow-lg">
            LOGGA IN
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col gap-4">
          <button className="w-full border border-gray-300 py-4 flex items-center justify-center gap-3 font-bold hover:bg-gray-50 transition">
            <img src="https://www.svgrepo.com/show/355037/google.svg" className="h-5 w-5" alt="Google" />
            Fortsätt med Google
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              Inte medlem än? <Link href="#" className="text-black font-black underline italic">BLI MEDLEM HÄR</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
