"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Schéma de validation Yup
const inscriptionSchema = yup.object().shape({
  nom: yup
    .string()
    .required("Le nom est requis")
    .min(5, "Le nom doit contenir au moins 5 caractères"),
  cin: yup
    .string()
    .required("Le numéro de CIN est requis")
    .matches(/^\d+$/, "Le CIN doit contenir uniquement des chiffres")
    .length(8, "Le CIN doit contenir exactement 8 chiffres"),
  email: yup
    .string()
    .required("L'email est requis")
    .email("Format d'email invalide"),
  password: yup
    .string()
    .required("Le mot de passe est requis")
    .min(6, "Le mot de passe doit contenir au moins 6 caractères"),
  confirmPassword: yup
    .string()
    .required("La confirmation est requise")
    .oneOf([yup.ref('password'), null], "Les mots de passe ne correspondent pas"),
  acceptConditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions pour continuer"),
});

const InscriptionForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm({
    resolver: yupResolver(inscriptionSchema),
  });

  const onRegister = (data) => {
    console.log("Inscription réussie :", data);
  };

  const inputStyle = {
    width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "6px", marginTop: "5px"
  };
  const errorStyle = { color: "#dc2626", fontSize: "12px", marginTop: "4px" };

  return (
    <form 
      onSubmit={handleSubmit(onRegister)} 
      style={{ 
        maxWidth: "400px", 
        margin: "0 auto", 
        padding: "24px", 
        /* Modification : Cadre avec une couleur bleu clair et des coins arrondis */
        border: "2px solid #93c5fd", 
        borderRadius: "12px", 
        backgroundColor: "#fff",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
        fontFamily: "sans-serif"
      }}
    >
      {/* Modification : Titre en gras et coloré en bleu foncé royal */}
      <h2 style={{ 
        marginBottom: "24px", 
        textAlign: "center", 
        fontWeight: "800", 
        color: "#1e3a8a",
        fontSize: "22px"
      }}>
        Créer un compte
      </h2>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold" }}>Nom</label>
        <input type="text" style={{...inputStyle, borderColor: errors.nom ? '#dc2626' : '#ccc'}} {...register("nom")} />
        {errors.nom && <p style={errorStyle}>{errors.nom.message}</p>}
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold" }}>CIN</label>
        <input type="text" style={{...inputStyle, borderColor: errors.cin ? '#dc2626' : '#ccc'}} {...register("cin")} />
        {errors.cin && <p style={errorStyle}>{errors.cin.message}</p>}
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold" }}>Email</label>
        <input type="email" style={{...inputStyle, borderColor: errors.email ? '#dc2626' : '#ccc'}} {...register("email")} />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold" }}>Mot de passe</label>
        <input type="password" style={{...inputStyle, borderColor: errors.password ? '#dc2626' : '#ccc'}} {...register("password")} />
        {errors.password && <p style={errorStyle}>{errors.password.message}</p>}
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ fontWeight: "bold" }}>Confirmation du mot de passe</label>
        <input type="password" style={{...inputStyle, borderColor: errors.confirmPassword ? '#dc2626' : '#ccc'}} {...register("confirmPassword")} />
        {errors.confirmPassword && <p style={errorStyle}>{errors.confirmPassword.message}</p>}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
          <input type="checkbox" {...register("acceptConditions")} />
          <span>J'accepte les conditions</span>
        </label>
        {errors.acceptConditions && <p style={errorStyle}>{errors.acceptConditions.message}</p>}
      </div>

      <button type="submit" style={{ width: "100%", padding: "12px", backgroundColor: "#10b981", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
        S'inscrire
      </button>

      {isSubmitSuccessful && (
        <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#ecfdf5", border: "1px solid #10b981", borderRadius: "6px", color: "#065f46", textAlign: "center", fontWeight: "600" }}>
          ✓ Compte créé avec succès !
        </div>
      )}
    </form>
  );
};

export default InscriptionForm;