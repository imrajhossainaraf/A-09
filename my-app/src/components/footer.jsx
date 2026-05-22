export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-100 py-14">
      <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-br from-pink-500/30 to-violet-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-40 w-40 rounded-full bg-gradient-to-tr from-amber-400/20 to-sky-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/20">
              <span>🐾</span>
              PetAdopt
            </div>
            <p className="max-w-sm text-sm text-slate-300">
              Helping furry friends find warm, loving homes with joyful adoption tools and pet-friendly community support.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Email: contact@petadopt.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Adoption Way, Pet City</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="#" className="transition hover:text-white">Facebook</a>
              <a href="#" className="transition hover:text-white">Twitter</a>
              <a href="#" className="transition hover:text-white">Instagram</a>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-400 shadow-sm">
              <p className="font-semibold text-white">Join the paw pack</p>
              <p>Discover pets, share heartwarming stories, and help every animal feel loved.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} PetAdopt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
