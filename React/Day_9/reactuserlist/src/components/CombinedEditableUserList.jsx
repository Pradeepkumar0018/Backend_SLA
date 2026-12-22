import React, { useState } from 'react';

export default function CombinedEditableUserList() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Virat Kohli', age: 38 },
    { id: 2, name: 'Rohit Sharma', age: 39 },
    { id: 3, name: 'Jasprit Bumrah', age: 33 },
  ]);
  const [editId, setEditId] = useState(null);
  const [editedUser, setEditedUser] = useState({});

  function handleEdit(index) {
    setEditId(index);
    setEditedUser({ ...users[index] });
  }

  function handleCancel() {
    setEditId(null);
    setEditedUser({});
  }

  function handleSave(event) {
    event.preventDefault();
    const updatedUsers = [...users];
    updatedUsers[editId] = { ...editedUser };
    setUsers(updatedUsers);
    handleCancel();
  }

  function handleDelete(index) {
    setUsers(users.filter((_, i) => i !== index));
    handleCancel();
  }

  return (
    <div>
      <h1>User List</h1>
      {users.map((user, index) => (
        <div key={user.id}>
          {editId === index ? (
            <form onSubmit={handleSave}>
              <p>
                <input placeholder="Name" value={editedUser.name} required
                  onChange={e => setEditedUser({ ...editedUser, name: e.target.value })} />
              </p>
              <p>
                <input placeholder="Age" type="number" min="0" value={editedUser.age} required
                  onChange={e => setEditedUser({ ...editedUser, age: e.target.value })} />
              </p>
              <button type="submit">Save</button>
              <button type="button" onClick={handleCancel}>Cancel</button>
            </form>
          ) : (
            <>
              <p>Name: {user.name}</p>
              <p>Age: {user.age}</p>
              <button onClick={() => handleEdit(index)}>Edit</button>
              <button onClick={() => handleDelete(index)}>Delete</button>
            </>
          )}
          <hr />
        </div>
      ))}
    </div>
  );
}

