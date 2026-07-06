import React from "react";
import ContactForm from "../compenents/ContactForm";


const ContactPage = () => {
  return (
    <div className="contact-page" style={{ display: "flex", gap: "40px", padding: "40px" }}>
      {/* Colonne 1 : Formulaire */}
      <div className="contact-column" style={{ flex: 1 }}>
        <ContactForm/>
      </div>

      {/* Colonne 2 : Coordonnées */}
      <div className="contact-column contact-info" style={{ flex: 1 }}>
        <h2>Nos coordonnées</h2>
        <ul>
          <li><strong>Adresse :</strong> 12 Rue des Oliviers, Tunis, Tunisie</li>
          <li><strong>Téléphone :</strong> +216 71 234 567</li>
          <li><strong>Email :</strong> contact@monentreprise.tn</li>
          <li><strong>Horaires :</strong> Lun - Ven, 9h00 - 18h00</li>
        </ul>
      </div>
    </div>
  );
};

export default ContactPage;