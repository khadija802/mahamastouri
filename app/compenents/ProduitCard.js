import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <Link
      href={`/produits/${produit.id}`}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200"
    >
      <div className="aspect-square overflow-hidden bg-slate-100">
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 space-y-1">
        <span className="text-xs uppercase tracking-wide text-blue-600 font-medium">
          {produit.categorie}
        </span>
        <h3 className="font-poppins font-semibold text-slate-900 line-clamp-2">
          {produit.nom}
        </h3>
        <p className="text-lg font-bold text-slate-900">
          {produit.prix.toFixed(2)} DT
        </p>
      </div>
    </Link>
  );
}