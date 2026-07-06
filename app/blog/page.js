"use client";

import React from 'react';
import blogPosts from '../data/blogPosts';
import BlogPostCard from '../compenents/BlogPostCard'; // Import ajusté avec votre dossier "compenents"

const BlogPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Le Blog TechStore</h1>
      <p style={styles.subtitle}>Retrouvez toutes les dernières actualités de la tech et nos guides d'achat.</p>
      
      <div style={styles.grid}>
        {blogPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', fontFamily: 'sans-serif' },
  mainTitle: { textAlign: 'center', fontSize: '2.5rem', marginBottom: '10px', color: '#111' },
  subtitle: { textAlign: 'center', color: '#6b7280', marginBottom: '40px', fontSize: '1.1rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }
};

export default BlogPage;