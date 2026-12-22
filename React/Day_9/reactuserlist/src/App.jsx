import React, { useState } from 'react';
import CombinedEditableUserList from './components/CombinedEditableUserList.jsx';
import UserList from './components/UserList.jsx';

function App() {
  const [task, setTask] = useState(1);

  return (
    <div>
      <button onClick={() => setTask(1)}>Task 1</button>{' '}
      <button onClick={() => setTask(2)}>Task 2</button>
      {task === 1 ? <CombinedEditableUserList /> : <UserList />}
    </div>
  );
}

export default App;
