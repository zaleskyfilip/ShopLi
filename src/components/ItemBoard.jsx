import React, { useState } from 'react';
import ItemForm from './ItemForm';
import Item from './Item';

function ItemBoard({ items, onAddItem, onToggleItem, onDeleteItem, onEditItem }) {
  const [showResolved, setShowResolved] = useState(false);
  const filteredItems = showResolved ? items : items.filter(item => !item.resolved);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>Položky ({filteredItems.length})</h3>
        
        <label 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
          title="Zobrazit nebo skrýt nakoupené položky"
        >
          <input 
            type="checkbox" 
            checked={showResolved} 
            onChange={(e) => setShowResolved(e.target.checked)} 
          /> 
          Včetně vyřešených
        </label>
      </div>

      <ItemForm onAdd={onAddItem} />

      <div>
        {filteredItems.map(item => (
          <Item 
            key={item.id} 
            item={item} 
            onToggle={onToggleItem} 
            onDelete={onDeleteItem} 
            onEdit={onEditItem} 
          />
        ))}
      </div>
    </>
  );
}

export default ItemBoard;