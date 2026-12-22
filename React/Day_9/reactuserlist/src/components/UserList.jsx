import React, { useState } from 'react';

function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Virat Kohli', email: 'virat@example.com' },
    { id: 2, name: 'Rohit Sharma', email: 'rohit@example.com' },
    { id: 3, name: 'Jasprit Bumrah', email: 'jasprit@example.com' }
  ]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  function handleEdit(user) {
    setEditId(user.id);
    setEditData({ ...user });
  }

  function handleUpdate(e) {
    e.preventDefault();
    setUsers(users.map(user =>
      user.id === editId ? { ...user, ...editData } : user
    ));
    setEditId(null);
    setEditData({});
  }

  function handleCancel() {
    setEditId(null);
    setEditData({});
  }

  function handleDelete(id) {
    setUsers(users.filter(user => user.id !== id));
    if (editId === id) handleCancel();
  }

  return (
    <div>
      <h1>User List</h1>
      {users.map(user => (
        <div key={user.id}>
          {editId === user.id ? (
            <form onSubmit={handleUpdate}>
              <p><input placeholder="Name" value={editData.name} required
                onChange={e => setEditData({ ...editData, name: e.target.value })} /></p>
              <p><input type="email" placeholder="Email" value={editData.email} required
                onChange={e => setEditData({ ...editData, email: e.target.value })} /></p>
              <button type="submit">Save</button>{' '}
              <button type="button" onClick={handleCancel}>Cancel</button>
            </form>
          ) : (
            <>
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
              <button onClick={() => handleEdit(user)}>Edit</button>{' '}
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </>
          )}
          <hr />
        </div>
      ))}
    </div>
  );
}

export default UserList;
