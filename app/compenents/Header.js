export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 py-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-2 px-4">
        <h1 className="font-poppins text-3xl font-bold text-center text-slate-900">
          TechStore
        </h1>
        <p className="text-sm text-slate-500 italic text-center">
          Découvrez les meilleurs produits technologiques au meilleur prix.
        </p>
      </div>
    </header>
  );
}