import React from 'react';
import MemberForm from './MemberForm';
import Member from './Member';

function MemberBoard({ listName, ownerName, members, isOwner, loggedInUser, onAddMember, onRemoveMember }) {
  return (
    <>
      <h3 style={{ marginTop: 0, marginBottom: '15px' }}>Členové ({members.length + 1})</h3>
      
      {isOwner && (
        <MemberForm 
          onAdd={onAddMember} 
          members={members} 
          ownerName={ownerName} 
        />
      )}

      <div className="member-row">
        <div style={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1 }}>
          <i className="bi bi-star-fill" style={{ color: 'var(--primary)', flexShrink: 0, marginRight: '8px' }}></i>
          <span className="scrollable-text" title={`${ownerName} (Vlastník)`}>
            {ownerName} {isOwner ? "(Já) " : ""}- Vlastník
          </span>
        </div>
      </div>

      {members.map(member => (
        <Member 
          key={member.id} 
          member={member} 
          isOwner={isOwner}
          loggedInUser={loggedInUser}
          onRemove={onRemoveMember} 
          listName={listName} 
        />
      ))}
    </>
  );
}

export default MemberBoard;