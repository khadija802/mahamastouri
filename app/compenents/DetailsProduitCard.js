"use client";

import React from 'react';

const DetailsProduitCard = ({ produit }) => {
  // Sécurité si l'id dans l'URL ne correspond à aucun produit
  if (!produit) {
    return (
      <div style={{ textAlign: "center", padding: "50px", fontFamily: "sans-serif" }}>
        <h2 style={{ color: "#dc2626" }}>Produit introuvable</h2>
        <p style={{ color: "#6b7280" }}>L'article demandé n'existe pas ou a été déplacé.</p>
      </div>
    );
  }

  const handleAcheter = () => {
    alert("Commande confirmée");
  };

  return (
    <div style={{
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "24px",
      maxWidth: "500px",
      margin: "0 auto",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      backgroundColor: "#fff",
      fontFamily: "sans-serif"
    }}>
      {/* Affichage de la véritable image du produit */}
      <div style={{
        width: "100%",
        height: "300px",
        borderRadius: "8px",
        marginBottom: "20px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3f4f6"
      }}>
        <img 
          src={produit.image} 
          alt={produit.nom}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover" // Permet à l'image de remplir proprement l'espace sans se déformer
          }}
          onError={(e) => {
            // Alternative visuelle si l'image Unsplash ne charge pas
            e.target.style.display = 'none';
            e.target.parentNode.innerText = `[ Image de ${produit.nom} ]`;
          }}
        />
      </div>

      <span style={{ 
        display: "inline-block", 
        padding: "4px 10px", 
        backgroundColor: "#f59e0b", 
        color: "#fff", 
        borderRadius: "20px", 
        fontSize: "12px", 
        fontWeight: "bold", 
        marginBottom: "10px" 
      }}>
        {produit.categorie}
      </span>

      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "10px", color: "#1f2937" }}>
        {produit.nom}
      </h1>

      <p style={{ color: "#4b5563", lineHeight: "1.6", marginBottom: "25px", fontSize: "14px" }}>
        {produit.description}
      </p>

      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        borderTop: "1px solid #f3f4f6", 
        paddingTop: "20px" 
      }}>
        <span style={{ fontSize: "24px", fontWeight: "bold", color: "#10b981" }}>
          {produit.prix.toFixed(2)} DT
        </span>
        
        <button
          onClick={handleAcheter}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px 24px",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "15px"
          }}
        >
          Acheter
        </button>
      </div>
    </div>
  );
};

export default DetailsProduitCard;