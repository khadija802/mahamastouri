"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// 1. Définition du schéma de validation Yup selon les règles exactes de l'exercice
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Le nom est requis")
    .min(4, "Le nom doit contenir au moins 4 caractères"),
  email: yup
    .string()
    .required("L'email est requis")
    .email("Veuillez saisir une adresse email valide"),
  telephone: yup
    .string()
    .required("Le téléphone est requis")
    .matches(/^\d+$/, "Le téléphone doit contenir uniquement des chiffres")
    .length(8, "Le téléphone doit contenir exactement 8 caractères"),
  message: yup
    .string()
    .required("Le message est requis")
    .max(30, "Le message ne doit pas dépasser 30 caractères"),
});

const ContactForm = () => {
  // 2. Initialisation de React Hook Form avec le résolveur Yup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Fonction appelée uniquement si la validation réussit
  const onSubmit = (data) => {
    console.log("Données du formulaire valides :", data);
    // Optionnel : reset(); si vous voulez vider le formulaire après succès
  };

  // Styles partagés pour les inputs
  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    fontWeight: "bold",
    marginBottom: "5px",
    fontSize: "14px"
  };

  const errorStyle = {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "4px",
    fontWeight: "500"
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: "450px" }}>
      
      {/* Champ Nom (name) */}
      <div style={{ marginBottom: "15px" }}>
        <label style={labelStyle}>Nom</label>
        <input
          type="text"
          placeholder="Votre nom complet"
          style={{ ...inputStyle, borderColor: errors.name ? "#dc2626" : "#ccc" }}
          {...register("name")}
        />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
      </div>

      {/* Champ Email (email) */}
      <div style={{ marginBottom: "15px" }}>
        <label style={labelStyle}>Email</label>
        <input
          type="email"
          placeholder="exemple@domaine.com"
          style={{ ...inputStyle, borderColor: errors.email ? "#dc2626" : "#ccc" }}
          {...register("email")}
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      {/* Champ Téléphone (telephone) */}
      <div style={{ marginBottom: "15px" }}>
        <label style={labelStyle}>Téléphone</label>
        <input
          type="text"
          placeholder="Ex: 71234567"
          style={{ ...inputStyle, borderColor: errors.telephone ? "#dc2626" : "#ccc" }}
          {...register("telephone")}
        />
        {errors.telephone && <p style={errorStyle}>{errors.telephone.message}</p>}
      </div>

      {/* Champ Message (message) */}
      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>Message</label>
        <textarea
          placeholder="Votre message (max 30 caractères)..."
          rows="4"
          style={{ ...inputStyle, resize: "none", borderColor: errors.message ? "#dc2626" : "#ccc" }}
          {...register("message")}
        ></textarea>
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}
      </div>

      {/* Bouton de validation */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px 16px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "16px"
        }}
      >
        Envoyer
      </button>

      {/* Carte Message Reçu (s'affiche si isSubmitSuccessful est vrai) */}
      {isSubmitSuccessful && (
        <div style={{
          marginTop: "20px",
          padding: "15px 20px",
          backgroundColor: "#ecfdf5",
          border: "1px solid #10b981",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <span style={{ color: "#10b981", fontSize: "20px", fontWeight: "bold" }}>✓</span>
          <p style={{ color: "#065f46", fontWeight: "600", margin: 0, fontSize: "14px" }}>
            Votre message a été envoyé avec succès !
          </p>
        </div>
      )}

    </form>
  );
};

export default ContactForm;