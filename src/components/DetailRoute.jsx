import React, { useState } from 'react';
import Header from './Header';
import ItemBoard from './ItemBoard';
import MemberBoard from './MemberBoard';
import EditModal from './EditModal'; 
import { initialData, LOGGED_IN_USER } from '../mockData';

function DetailRoute() {
  const [list, setList] = useState(initialData);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: null, targetId: null, text: '' });

  const isOwner = list.owner === LOGGED_IN_USER;
  const resolvedCount = list.items.filter(i => i.resolved).length;
  const totalCount = list.items.length;
  const pct = totalCount === 0 ? 0 : Math.round((resolvedCount / totalCount) * 100);

  const handleNameChange = (newName) => setList({ ...list, name: newName });
  const handleAddItem = (text) => setList({ ...list, items: [...list.items, { id: Date.now(), text, resolved: false }] });
  const handleToggleItem = (itemId) => setList({ ...list, items: list.items.map(item => item.id === itemId ? { ...item, resolved: !item.resolved } : item) });
  const handleDeleteItem = (itemId) => setList({ ...list, items: list.items.filter(item => item.id !== itemId) });
  const handleAddMember = (name) => setList({ ...list, members: [...list.members, { id: "user_" + Date.now(), name }] });
  const handleRemoveMember = (memberId) => setList({ ...list, members: list.members.filter(m => m.id !== memberId) });

  const openListEdit = () => setModalConfig({ isOpen: true, type: 'list', targetId: null, text: list.name });
  const openItemEdit = (itemId, currentText) => setModalConfig({ isOpen: true, type: 'item', targetId: itemId, text: currentText });
  const closeEditModal = () => setModalConfig({ ...modalConfig, isOpen: false });

  const saveEditModal = (newText) => {
    if (newText.trim() === "") return;
    
    if (modalConfig.type === 'list') {
      setList({ ...list, name: newText });
    } else if (modalConfig.type === 'item') {
      setList({
        ...list,
        items: list.items.map(item => item.id === modalConfig.targetId ? { ...item, text: newText } : item)
      });
    }
    closeEditModal();
  };

  return (
    <div className="container" style={{ marginTop: '20px' }}>
      <Header 
        name={list.name} 
        isOwner={isOwner} 
        onEditClick={openListEdit} 
      />
      
      <div className="detail-layout">
        <div className="main-col card">
          <ItemBoard 
            items={list.items}
            onAddItem={handleAddItem}
            onToggleItem={handleToggleItem}
            onDeleteItem={handleDeleteItem}
            onEditItem={openItemEdit} 
          />
        </div>
        
        <div className="side-col">
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ marginTop: 0 }}>Statistika</h3>
            <div className="pie-chart" style={{ '--resolved-pct': `${pct}%`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ background: 'var(--card-bg)', width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {pct}%
                </div>
            </div>
            <p>Dokončeno: <strong>{resolvedCount}/{totalCount}</strong></p>
          </div>
          
          <div className="card">
            <MemberBoard 
              listName={list.name} 
              ownerName={list.ownerName}
              members={list.members}
              isOwner={isOwner}
              loggedInUser={LOGGED_IN_USER}
              onAddMember={handleAddMember}
              onRemoveMember={handleRemoveMember}
            />
          </div>
        </div>
      </div>

      <EditModal 
        isOpen={modalConfig.isOpen}
        title={modalConfig.type === 'list' ? 'Přejmenovat seznam' : 'Přejmenovat položku'}
        initialText={modalConfig.text}
        maxLength={modalConfig.type === 'list' ? 35 : 80}
        onClose={closeEditModal}
        onSave={saveEditModal}
      />
    </div>
  );
}

export default DetailRoute;