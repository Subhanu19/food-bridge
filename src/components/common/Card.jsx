import React from 'react';

const Card = ({ children, className = '', title = null }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
    {title && <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>}
    {children}
  </div>
);

export default Card;