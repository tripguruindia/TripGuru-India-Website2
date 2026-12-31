import React from 'react';
import guides from 'virtual:blog-guides';

// Blog articles about the page's destination. Plain <a>, not a router link: the
// blog is static HTML outside the app.
export const RelatedGuides = ({ path }: { path: string }) => {
  const posts = guides[path];
  if (!posts) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-[11px] uppercase tracking-[0.2em] text-gold font-bold">Guides from our blog</h3>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/blog/${post.slug}`} className="text-sm text-text-secondary underline decoration-gold/40 underline-offset-4 hover:text-gold transition-colors">
              {post.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
