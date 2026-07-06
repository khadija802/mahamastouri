import React from "react";


import { produits } from "../../data/produits";
import DetailsProduitCard from "@/app/compenents/DetailsProduitCard";

export default async function PageProduitUnique({ params }) {
  // Récupération de l'ID depuis l'URL dynamique
  const { id } = await params;
  
  // Recherche du produit correspondant dans vos données fictives
  const produitTrouve = produits.find((p) => p.id.toString() === id.toString());

  return (
    <div style={{ padding: "40px 20px", minHeight: "80vh", backgroundColor: "#f9fafb" }}>
      <DetailsProduitCard produit={produitTrouve} />
    </div>
  );
}