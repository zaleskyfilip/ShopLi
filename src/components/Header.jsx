import React from 'react';

function Header({ name, isOwner, onEditClick }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
      <button 
        className="outline" 
        style={{ flexShrink: 0, border: 'none', boxShadow: 'none', padding: '8px 12px', borderRadius: '10px', fontWeight: 600 }}
        title="Zpět na přehled seznamů"
      >
        <i className="bi bi-arrow-left"></i> Zpět
      </button>
      
      <h2 className="scrollable-text" style={{ margin: 0, fontSize: '1.8rem' }} title={name}>
        {name}
      </h2>
      
      {isOwner && (
        <button 
          className="title-edit-btn" 
          onClick={onEditClick}
          title="Přejmenovat tento seznam"
        >
          <i className="bi bi-pencil"></i>
        </button>
      )}
    </div>
  );
}

export default Header;