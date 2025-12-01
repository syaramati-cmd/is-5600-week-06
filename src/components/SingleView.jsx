import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function SingleView({ data }) {
  const { id } = useParams();
  const product = data.find((p) => String(p.id) === id);

  if (!product) return (
    <div className="mw7 center pa3">
      <p>Product not found.</p>
      <Link to="/" className="link blue">Back to products</Link>
    </div>
  );

  return (
    <div className="mw7 center pa3 ba br2 mv4 bg-white">
      <h2 className="f3 mb2">{product.title || 'No Title'}</h2>
      <p className="f5 mb2">${product.price !== undefined ? product.price.toFixed(2) : 'N/A'}</p>
      <p className="mb2">{product.description || 'No Description'}</p>
      <div className="mb3">
        {product.tags && product.tags.map((t) => (
          <span key={t} className="f7 pa1 ba mr1 br1">{t}</span>
        ))}
      </div>
      <Link to="/" className="link blue">← Back to Products</Link>
    </div>
  );
}