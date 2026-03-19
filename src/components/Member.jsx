import React from 'react';

function Member({ member, isOwner, loggedInUser, onRemove, listName }) {
  const isMe = member.id === loggedInUser;

  const handleRemove = () => {
    if (window.confirm(`Opravdu chcete zrušit sdílení s uživatelem "${member.name}"?`)) {
      onRemove(member.id);
    }
  };

  const handleLeave = () => {
    if (window.confirm(`Opravdu chcete trvale opustit seznam "${listName}"?`)) {
      onRemove(member.id);
    }
  };

  return (
    <div className="member-row">
      <div style={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1, marginRight: '10px' }}>
        <i className="bi bi-person-fill" style={{ flexShrink: 0, marginRight: '8px' }}></i>
        <span className="scrollable-text" title={member.name}>
          {member.name} {isMe ? "(Já)" : ""}
        </span>
      </div>
      {isOwner && (
        <button className="danger" style={{ flexShrink: 0 }} onClick={handleRemove} title="Zrušit sdílení s tímto členem">
          Odebrat
        </button>
      )}
      {!isOwner && isMe && (
        <button className="danger" style={{ flexShrink: 0 }} onClick={handleLeave} title="Trvale odejít a smazat tento seznam ze svých">
          Odejít
        </button>
      )}
    </div>
  );
}

export default Member;