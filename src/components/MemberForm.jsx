import React, { useState } from 'react';

function MemberForm({ onAdd, members, ownerName }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName === "") return;

    const isDuplicate = members.some(m => m.name.toLowerCase() === trimmedName.toLowerCase()) || 
                        ownerName.toLowerCase() === trimmedName.toLowerCase();

    if (isDuplicate) {
      setError("Tento uživatel již v seznamu je.");
      return;
    }

    onAdd(trimmedName);
    setName("");
    setError("");
  };

  return (
    <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid var(--border)' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(""); 
          }} 
          placeholder="Jméno..." 
          maxLength="30"
          style={{ flex: 1, borderColor: error ? 'var(--danger)' : 'var(--border)' }}
          title="Zadejte jméno osoby, se kterou chcete seznam sdílet"
        />
        <button type="submit" style={{ flexShrink: 0, borderRadius: '12px' }} title="Přidat člena k nákupu">
          Přidat
        </button>
      </form>
      
      {error && (
        <div style={{ color: 'var(--danger)', fontSize: '13px', marginTop: '8px', textAlign: 'left' }}>
          <i className="bi bi-exclamation-circle"></i> {error}
        </div>
      )}
    </div>
  );
}

export default MemberForm;