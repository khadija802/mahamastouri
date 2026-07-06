import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/inscription", label: "Inscription" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export default function NavBar() {
  return (
    <nav className="bg-slate-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-white font-poppins font-semibold text-lg">
          <span className="inline-block w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">
            TS
          </span>
          TechStore
        </Link>

        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-slate-600 transition-colors duration-200 hover:text-blue-400"
              > 
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/inscription"
          className="bg-blue-600 hover:bg-blue-700 transition-colors duration-200 text-white px-4 py-2 rounded-lg font-medium"
        >
       Connexion
        </Link>
        </div>
        </nav>
         )}
