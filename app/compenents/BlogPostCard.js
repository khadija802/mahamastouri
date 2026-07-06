"use client";

import React from 'react';
import Link from 'next/link';

const BlogPostCard = ({ post }) => {
  return (
    <div style={styles.card}>
      <img src={post.image} alt={post.titre} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{post.titre}</h3>
        <p style={styles.excerpt}>{post.extrait}</p>
        <Link href={`/blog/${post.id}`} style={styles.button}>
          Lire plus
        </Link>
      </div>
    </div>
  );
};

const styles = {
  card: { border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontFamily: 'sans-serif' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  content: { padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 },
  title: { margin: '0 0 10px 0', fontSize: '1.25rem', color: '#111', fontWeight: 'bold' },
  excerpt: { color: '#6b7280', fontSize: '0.95rem', marginBottom: '20px', flexGrow: 1, lineHeight: '1.5' },
  button: { display: 'inline-block', padding: '10px 15px', backgroundColor: '#0070f3', color: '#fff', textDecoration: 'none', borderRadius: '6px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem' }
};

export default BlogPostCard;