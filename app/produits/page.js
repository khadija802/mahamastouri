import React from 'react';
import ProduitList from '../compenents/ProduitList';



export default function ProduitsPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Nos Produits High-Tech</h1>
      <ProduitList />
    </div>
  );
}