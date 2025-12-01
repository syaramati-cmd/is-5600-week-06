import React from 'react';

export default function Button({ text, handleClick }) {
  return (
    <button
      onClick={handleClick}
      className="f5 ba pa2 mr2 pointer"
    >
      {text}
    </button>
  );
}