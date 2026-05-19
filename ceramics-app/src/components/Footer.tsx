import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-xl tracking-widest uppercase text-stone-900 mb-3">
              MyGom
            </p>
            <p className="text-xs text-stone-400 leading-relaxed">
              Handmade ceramics rooted in the quiet beauty of the everyday.
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400 mb-4">Shop</p>
            <ul className="space-y-2 text-xs text-stone-500">
              {[
                { href: '/products', label: 'All Pieces' },
                { href: '/products?category=tea', label: 'Tea' },
                { href: '/products?category=vase', label: 'Vases' },
                { href: '/products?category=bowl', label: 'Bowls' },
                { href: '/products?category=set', label: 'Sets' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-stone-900 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-stone-400 mb-4">Contact</p>
            <ul className="space-y-2 text-xs text-stone-500">
              <li>studio@MyGom.co</li>
              <li>By appointment only</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-stone-100 text-[10px] text-stone-300 text-center tracking-widest uppercase">
          © {new Date().getFullYear()} MyGom Ceramics
        </div>
      </div>
    </footer>
  );
}
