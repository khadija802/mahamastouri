import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section
        className="relative rounded-2xl overflow-hidden bg-slate-900 text-white flex flex-col items-center justify-center text-center px-6 py-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.75), rgba(15,23,42,0.75)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <h2 className="font-poppins text-4xl font-bold mb-4">
          Bienvenue dans l&apos;univers High-Tech
        </h2>
        <p className="max-w-xl text-slate-200 mb-8">
          Découvrez notre sélection de produits technologiques innovants,
          pensés pour simplifier votre quotidien.
        </p>
        <div className="flex gap-4">
          <Link
            href="/produits"
            className="bg-blue-600 hover:bg-blue-300 transition-colors px-6 py-3 rounded-lg font-semibold"
          >
            Produits
          </Link>
          <Link
            href="/inscription"
            className="bg-white text-slate-200 hover:bg-slate-100 transition-colors px-6 py-3 rounded-lg font-semibold"
          >
            S&apos;inscrire
          </Link>
        </div>
      </section>
    </div>
  );
}