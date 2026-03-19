import React, { useState } from 'react';

function ItemForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      onAdd(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Nová položka..." 
        maxLength="80"
        style={{ flex: 1 }}
        title="Napište název nové položky"
      />
      <button type="submit" style={{ flexShrink: 0, borderRadius: '12px' }} title="Přidat položku na seznam">
        Přidat
      </button>
    </form>
  );
}

export default ItemForm;