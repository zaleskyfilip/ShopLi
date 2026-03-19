import React, { useState, useEffect } from 'react';

function EditModal({ isOpen, title, initialText, onClose, onSave, maxLength }) {
  const [text, setText] = useState(initialText);

  useEffect(() => {
    setText(initialText);
  }, [initialText, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content modal-animated" style={{ textAlign: 'center', padding: '40px', borderRadius: '24px', maxWidth: '420px', width: '90%', margin: '0 auto', boxSizing: 'border-box' }}>
        <div style={{ background: 'var(--primary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white', fontSize: '28px', boxShadow: '0 8px 16px rgba(67, 97, 238, 0.25)' }}>
          <i className="bi bi-pencil"></i>
        </div>
        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '1.5rem' }}>{title}</h3>
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') onSave(text); }}
          maxLength={maxLength}
          style={{ textAlign: 'left', width: '100%', boxSizing: 'border-box', fontSize: '1.1rem', padding: '14px 16px', borderRadius: '14px', border: '2px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text-color)' }}
          autoFocus
        />
        <div style={{ marginTop: '30px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button className="outline" onClick={onClose} style={{ flex: 1, borderRadius: '14px', padding: '14px', fontWeight: 600 }}>Zrušit</button>
          <button onClick={() => onSave(text)} style={{ flex: 1, borderRadius: '14px', padding: '14px', fontWeight: 600, boxShadow: '0 4px 12px rgba(67, 97, 238, 0.2)' }}>Uložit</button>
        </div>
      </div>
    </div>
  );
}

export default EditModal;