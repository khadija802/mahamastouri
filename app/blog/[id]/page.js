"use client";

import React, { use } from 'react'; // قمنا باستيراد الدالة use لفك الـ Promise
import Link from 'next/link';
import blogPosts from '../../data/blogPosts';

const BlogPostDetail = ({ params }) => {
 
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  

  const post = blogPosts.find((item) => item.id.toString() === id?.toString());

  if (!post) {
    return (
      <div style={styles.errorContainer}>
        <h2 style={{ color: "#dc2626", fontSize: "2rem", marginBottom: "10px" }}>Article introuvable</h2>
        <p style={{ color: "#6b7280", marginBottom: "20px" }}>L'article demandé n'existe pas ou a été déplacé.</p>
        <Link href="/blog" style={styles.backButton}>
          Retour au blog
        </Link>
      </div>
    );
  }

  // الشرط الثاني: عند إيجاد المقال وعرضه حسب شروط التمرين
  return (
    <article style={styles.container}>
      {/* زر العودة إلى المدونة */}
      <Link href="/blog" style={styles.backButton}>
        ← Retour au blog
      </Link>
      
      {/* أ) عنوان المقال */}
      <h1 style={styles.title}>{post.titre}</h1>
      
      {/* ب) تاريخ المقال */}
      <p style={styles.date}>Publié le {post.date}</p>
      
      {/* ج) صورة المقال */}
      <img src={post.image} alt={post.titre} style={styles.image} />
      
      {/* د) المحتوى الكامل للمقال */}
      <div style={styles.content}>
        <p>{post.contenuComplet}</p>
      </div>
    </article>
  );
};


const styles = {
  container: { maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' },
  errorContainer: { textAlign: "center", padding: "100px 20px", fontFamily: "sans-serif" },
  backButton: { display: 'inline-block', marginBottom: '30px', padding: '10px 20px', backgroundColor: '#0070f3', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.95rem' },
  title: { fontSize: '2.5rem', color: '#111', marginBottom: '10px', fontWeight: 'bold' },
  date: { color: '#6b7280', fontStyle: 'italic', marginBottom: '30px', fontSize: '1rem' },
  image: { width: '100%', maxHeight: '450px', objectFit: 'cover', borderRadius: '12px', marginBottom: '30px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' },
  content: { fontSize: '1.2rem', lineHeight: '1.8', color: '#374151', textAlign: 'justify' }
};

export default BlogPostDetail;