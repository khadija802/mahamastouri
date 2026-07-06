import React from 'react';
import InscriptionForm from '../compenents/InscriptionForm';


export default function InscriptionPage() {
  return (
    <div style={{ 
      padding: "60px 20px", 
      minHeight: "80vh", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center",
      backgroundColor: "#f9fafb" 
    }}>
      <div style={{ width: "100%", maxWidth: "450px" }}>
        <InscriptionForm />
      </div>
    </div>
  );
}