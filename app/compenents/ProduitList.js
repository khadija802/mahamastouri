"use client";

import React, { useState } from 'react';
import ProduitCard from './ProduitCard';
// ✅ Après (import par défaut)
import produits from '@/app/data/produits';

const ProduitList = () => {
  const [searchTerm, setSearchTerm] = useState("");


  const produitsFiltres = produits.filter((produit) =>
    produit.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>

      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="🔍 Rechercher un produit (ex: MacBook, Smartphone...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "500px",
            padding: "12px 20px",
            fontSize: "16px",
            border: "2px solid #e5e7eb",
            borderRadius: "30px",
            outline: "none",
            transition: "border-color 0.2s"
          }}
          onFocus={(e) => e.target.style.borderColor = "#2563eb"}
          onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
        />
      </div>

      {/* Grille de rendu des produits (3 colonnes demandées à la question 3) */}
      {produitsFiltres.length > 0 ? (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>
          {produitsFiltres.map((produit) => (
            <ProduitCard key={produit.id} produit={produit} />
          ))}
        </div>
      ) : 
      (
        <p style={{ textAlign: "center", color: "#6b7280", marginTop: "40px" }}>
          Aucun produit ne correspond à votre recherche "{searchTerm}".
        </p>
      )}

    </div>
  );
};

export default ProduitList;