import React from 'react';

function Item({ item, onToggle, onDelete, onEdit }) {
  const handleDelete = () => {
    if (window.confirm(`Opravdu chcete trvale smazat položku "${item.text}"?`)) {
      onDelete(item.id);
    }
  };

  return (
    <div className={`item-row ${item.resolved ? 'resolved' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1, paddingRight: '15px' }}>
        <input 
          type="checkbox" 
          checked={item.resolved} 
          onChange={() => onToggle(item.id)} 
          style={{ transform: 'scale(1.2)', flexShrink: 0 }} 
          title={item.resolved ? "Označit položku jako nekoupenou" : "Označit položku jako koupenou"}
        />
        <span className="scrollable-text" style={{ marginLeft: '10px' }} title={item.text}>
          {item.text}
        </span>
      </div>
      <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
        <button className="outline icon-btn" onClick={() => onEdit(item.id, item.text)} title="Přejmenovat tuto položku">
          <i className="bi bi-pencil"></i>
        </button>
        <button className="danger icon-btn" onClick={handleDelete} title="Trvale smazat položku ze seznamu">
          <i className="bi bi-x-square"></i>
        </button>
      </div>
    </div>
  );
}

export default Item;